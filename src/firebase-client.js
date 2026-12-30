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
  setDoc,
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

async function submitTrialApplication({ fullName, email, organization, useCase, planTier, lang }) {
  const user = await ensureSignedIn();
  if (!user) return null;

  const validUseCases = ['education', 'launch', 'publishing', 'toys', 'marketing', 'events'];
  const validPlans = ['creator-pro', 'studio-premium'];
  const now = new Date();
  const expires = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  const payload = {
    ownerId: user.uid,
    fullName: String(fullName || user.displayName || 'Applicant').trim().slice(0, 100) || 'Applicant',
    email: String(email || user.email || '').trim().slice(0, 200),
    organization: String(organization || 'Independent Studio').trim().slice(0, 150) || 'Independent Studio',
    useCase: validUseCases.includes(useCase) ? useCase : 'education',
    planTier: validPlans.includes(planTier) ? planTier : 'studio-premium',
    lang: ['en', 'zh-Hant', 'ja'].includes(lang) ? lang : 'en',
    trialDays: 30,
    status: 'pending',
    createdAt: now.toISOString(),
    expiresAt: expires.toISOString()
  };

  try {
    const ref = await addDoc(collection(db, 'trial_applications'), payload);
    return { applicationId: ref.id, expiresAt: payload.expiresAt, user };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'trial_applications');
  }
}

async function deleteTrialApplication(applicationId) {
  if (!auth.currentUser) return;
  try {
    await deleteDoc(doc(db, 'trial_applications', applicationId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `trial_applications/${applicationId}`);
  }
}

function subscribeUserData({ onRequests, onTrials, onAuthChange }) {
  let unsubReqs = null;
  let unsubTrials = null;

  onAuthStateChanged(auth, (user) => {
    if (unsubReqs) { unsubReqs(); unsubReqs = null; }
    if (unsubTrials) { unsubTrials(); unsubTrials = null; }
    if (onAuthChange) onAuthChange(user);
    if (!user) {
      if (onRequests) onRequests([]);
      if (onTrials) onTrials([]);
      return;
    }

    const reqQ = query(collection(db, 'demo_requests'), where('ownerId', '==', user.uid));
    unsubReqs = onSnapshot(
      reqQ,
      (snap) => {
        const docs = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
        if (onRequests) onRequests(docs);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'demo_requests')
    );

    const trialQ = query(collection(db, 'trial_applications'), where('ownerId', '==', user.uid));
    unsubTrials = onSnapshot(
      trialQ,
      (snap) => {
        const docs = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
        if (onTrials) onTrials(docs);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'trial_applications')
    );
  });
}

async function saveMappingProject({ id, name, lang, projectJson, surfaceCount, createdAt }) {
  const user = await ensureSignedIn();
  if (!user) return null;

  const now = new Date().toISOString();
  const payload = {
    ownerId: user.uid,
    name: String(name || 'Untitled Mapping').trim().slice(0, 120) || 'Untitled Mapping',
    lang: ['en', 'zh-Hant', 'ja'].includes(lang) ? lang : 'en',
    projectJson: String(projectJson || '{}').slice(0, 400000),
    surfaceCount: Number.isFinite(Number(surfaceCount))
      ? Math.max(0, Math.min(200, Math.round(Number(surfaceCount))))
      : 0,
    createdAt: createdAt || now,
    updatedAt: now
  };

  try {
    if (id) {
      await setDoc(doc(db, 'mapping_projects', id), payload, { merge: false });
      return { id, updatedAt: now, createdAt: payload.createdAt, user };
    }
    const ref = await addDoc(collection(db, 'mapping_projects'), payload);
    return { id: ref.id, updatedAt: now, createdAt: payload.createdAt, user };
  } catch (err) {
    handleFirestoreError(err, id ? OperationType.UPDATE : OperationType.CREATE, id ? `mapping_projects/${id}` : 'mapping_projects');
  }
}

async function deleteMappingProject(projectId) {
  if (!auth.currentUser || !projectId) return;
  try {
    await deleteDoc(doc(db, 'mapping_projects', projectId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `mapping_projects/${projectId}`);
  }
}

function subscribeMappingProjects({ onProjects, onAuthChange }) {
  let unsub = null;
  return onAuthStateChanged(auth, (user) => {
    if (unsub) { unsub(); unsub = null; }
    if (onAuthChange) onAuthChange(user);
    if (!user) {
      if (onProjects) onProjects([]);
      return;
    }
    const q = query(collection(db, 'mapping_projects'), where('ownerId', '==', user.uid));
    unsub = onSnapshot(
      q,
      (snap) => {
        const docs = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
        if (onProjects) onProjects(docs);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'mapping_projects')
    );
  });
}

window.ARWISDOM_FIREBASE = {
  submitDemoRequest,
  deleteDemoRequest,
  submitTrialApplication,
  deleteTrialApplication,
  subscribeUserData,
  saveMappingProject,
  deleteMappingProject,
  subscribeMappingProjects,
  signInWithGoogle: ensureSignedIn,
  signOutUser: () => signOut(auth),
  getCurrentUser: () => auth.currentUser,
  isEmbedded: () => window.self !== window.top
};
