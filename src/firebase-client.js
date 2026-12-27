import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getFirestore,
  onSnapshot,
  query,
  where
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
};

function handleFirestoreError(error, operationType, path) {
  const u = auth.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid ?? null,
      email: u?.email ?? null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId ?? null,
      providerInfo: u?.providerData?.map((p) => ({
        providerId: p.providerId,
        email: p.email
      })) || []
    }
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function ensureSignedIn() {
  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
    window.location.replace(standaloneUrl.toString());
    return null;
  }
  if (auth.currentUser) return auth.currentUser;
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

async function submitDemoRequest({ email, lang, itemsSummary, estimatedTotal }) {
  const user = await ensureSignedIn();
  if (!user) return null;

  const cleanEmail = String(email || user.email || '').trim().slice(0, 200);
  const cleanLang = ['en', 'zh-Hant', 'ja'].includes(lang) ? lang : 'en';
  const cleanSummary = String(itemsSummary || 'Studio Inquiry').trim().slice(0, 500) || 'Studio Inquiry';
  const cleanTotal = Number.isFinite(Number(estimatedTotal))
    ? Math.min(1000000, Math.max(0, Number(estimatedTotal)))
    : 0;

  const payload = {
    ownerId: user.uid,
    email: cleanEmail,
    lang: cleanLang,
    itemsSummary: cleanSummary,
    estimatedTotal: cleanTotal,
    status: 'submitted',
    createdAt: new Date().toISOString()
  };

  try {
    const ref = await addDoc(collection(db, 'demo_requests'), payload);
    return { requestId: ref.id, user };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'demo_requests');
  }
}

async function deleteDemoRequest(requestId) {
  if (!auth.currentUser) return;
  try {
    await deleteDoc(doc(db, 'demo_requests', requestId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `demo_requests/${requestId}`);
  }
}

function subscribeUserRequests(onUpdate, onAuthChange) {
  let unsubSnap = null;
  onAuthStateChanged(auth, (user) => {
    if (unsubSnap) {
      unsubSnap();
      unsubSnap = null;
    }
    if (onAuthChange) onAuthChange(user);
    if (!user) {
      onUpdate([]);
      return;
    }
    const q = query(
      collection(db, 'demo_requests'),
      where('ownerId', '==', user.uid)
    );
    unsubSnap = onSnapshot(
      q,
      (snap) => {
        const docs = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
        onUpdate(docs);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'demo_requests')
    );
  });
}

window.ARWISDOM_FIREBASE = {
  submitDemoRequest,
  deleteDemoRequest,
  subscribeUserRequests,
  signOutUser: () => signOut(auth),
  getCurrentUser: () => auth.currentUser,
  isEmbedded: () => window.self !== window.top
};
