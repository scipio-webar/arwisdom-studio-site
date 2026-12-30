(() => {
  'use strict';

  // =========================================================================
  // 1. MULTILINGUAL DICTIONARY (EN / 繁體中文 / 日本語)
  // =========================================================================
  const VM_I18N = {
    en: {
      pageTitle: 'ARWISDOM Video Mapping Studio — Studio Premium | madmadman.com',
      brandTitle: 'VIDEO MAPPING',
      quad: 'Quad', tri: 'Tri', circle: 'Circle', mask: 'Mask',
      playing: 'Playing', paused: 'Paused',
      snap: 'Snap', testGrid: 'Test Grid', stageGuide: 'Stage Guide',
      cloudProjects: 'Cloud', cloudSave: 'Save Cloud',
      loadJson: 'JSON ↑', saveJson: 'JSON ↓',
      signIn: 'Sign In', signOut: 'Sign Out', output: 'Output ↗', exitOutput: 'Exit Output',
      tabCanvas: 'Canvas', tabLayers: 'Layers & Media', tabInspector: 'Inspector',
      surfaces: 'Surfaces', mediaSources: 'Media Sources', addFile: '+ File', webcam: 'Cam',
      cues: 'Cues / Scenes', addCue: '+ Cue',
      inspector: 'Inspector', dup: 'Dup', reset: 'Reset', del: 'Del',
      stageReference: 'Stage Reference', uploadPhoto: 'Upload Photo', opacity: 'Opacity',
      shortcutsHint: 'Drag corners · Arrows nudge 1px (Shift 10px) · Dbl-click mask edge to add point',
      noSelection: 'Select a surface on the canvas or in Layers to edit warp, media, edge feathering, and color.',
      surfaceName: 'Surface Name', blendMode: 'Blend Mode',
      blendNormal: 'Normal', blendAdditive: 'Additive (Light)', blendMultiply: 'Multiply',
      warpMesh: 'Warp Mesh Grid', perspective: 'Perspective',
      edgeFeather: 'Edge Feathering', softEdge: 'Soft Edge',
      top: 'Top', right: 'Right', bottom: 'Bottom', left: 'Left',
      uvTransform: 'UV Transform', rot: 'Rot', flipH: 'Flip H', flipV: 'Flip V',
      cropX: 'Crop X', cropY: 'Crop Y', scaleW: 'Scale W', scaleH: 'Scale H',
      colorFx: 'Color & FX', bright: 'Bright', contrast: 'Contrast', hue: 'Hue',
      maskHint: 'Double-click any edge on the canvas to insert a vertex. Select a vertex and press Backspace to remove it.',
      cloudModalTitle: 'ARWISDOM Studio Premium Cloud',
      cloudGateTitle: 'Unlock Premium Cloud Sync & Clean Projector Output',
      cloudGateDesc: 'Sign in with Google to save unlimited Video Mapping projects & cues to ARWISDOM Cloud (Firestore + Cloudflare D1/R2) and remove the preview watermark in Fullscreen Output Mode.',
      cloudSignInBtn: 'Sign In with Google (Studio Premium)',
      cloudNewProj: '+ New Scene', cloudSaveCurrent: 'Save Current Project',
      cloudEmpty: 'No cloud projects saved yet. Click "Save Current Project" to store your mapping scene.',
      cloudLoad: 'Load', cloudDelete: 'Delete',
      toastSavedCloud: 'Saved project to ARWISDOM Cloud!',
      toastLoadedCloud: 'Loaded project from Cloud',
      toastDeletedCloud: 'Deleted cloud project',
      toastUploadedR2: 'Media synced to Cloudflare R2!',
      toastSignedIn: 'Signed in — Premium Cloud & Clean Output unlocked',
      toastSignedOut: 'Signed out',
      genNames: {
        'gen-grid': 'Calibration Grid',
        'gen-arch': 'Facade Beams',
        'gen-tunnel': 'Kinetic Tunnel',
        'gen-plasma': 'Liquid Aurora',
        'gen-bars': 'Pulse Spectrum',
        'gen-stars': 'Spatial Drift'
      }
    },
    'zh-Hant': {
      pageTitle: 'ARWISDOM 裸眼投影與光雕映射工作室 — Studio Premium | madmadman.com',
      brandTitle: '光雕投影映射',
      quad: '四邊形', tri: '三角形', circle: '圓形', mask: '遮罩',
      playing: '播放中', paused: '已暫停',
      snap: '吸附', testGrid: '校正格線', stageGuide: '建築參考',
      cloudProjects: '雲端專案', cloudSave: '雲端儲存',
      loadJson: '匯入 JSON', saveJson: '匯出 JSON',
      signIn: '登入帳號', signOut: '登出', output: '全螢幕投影 ↗', exitOutput: '結束投影輸出',
      tabCanvas: '畫布', tabLayers: '圖層與素材', tabInspector: '屬性面板',
      surfaces: '映射表面', mediaSources: '影音素材庫', addFile: '+ 檔案', webcam: '鏡頭',
      cues: '場景快照 (Cues)', addCue: '+ 快照',
      inspector: '屬性面板', dup: '複製', reset: '重設', del: '刪除',
      stageReference: '現場建築參考圖', uploadPhoto: '上傳照片', opacity: '透明度',
      shortcutsHint: '拖曳角點變形 · 方向鍵微調 1px（Shift 10px）· 雙擊遮罩邊緣新增節點',
      noSelection: '請在畫布或圖層列表選擇一個表面，以調整透視變形、素材、羽化邊緣與色彩。',
      surfaceName: '表面名稱', blendMode: '混合模式',
      blendNormal: '正常', blendAdditive: '濾色加亮 (Additive)', blendMultiply: '色彩增值 (Multiply)',
      warpMesh: '曲面網格變形', perspective: '透視變形',
      edgeFeather: '邊緣融合羽化', softEdge: '邊緣柔化',
      top: '上緣', right: '右緣', bottom: '下緣', left: '左緣',
      uvTransform: 'UV 裁切與翻轉', rot: '旋轉', flipH: '水平翻轉', flipV: '垂直翻轉',
      cropX: '偏移 X', cropY: '偏移 Y', scaleW: '寬度縮放', scaleH: '高度縮放',
      colorFx: '色彩與特效', bright: '亮度', contrast: '對比', hue: '色相',
      maskHint: '在畫布上雙擊遮罩邊線即可新增節點；選取節點後按 Backspace 可刪除。',
      cloudModalTitle: 'ARWISDOM Studio Premium 雲端空間',
      cloudGateTitle: '解鎖尊榮雲端同步與無浮水印全螢幕投影輸出',
      cloudGateDesc: '使用 Google 帳號登入，即可將光雕投影專案與場景快照同步至 ARWISDOM 雲端（Firestore + Cloudflare D1/R2），並解鎖無浮水印全螢幕投影輸出。',
      cloudSignInBtn: '使用 Google 帳號登入（Studio Premium）',
      cloudNewProj: '+ 新建專案', cloudSaveCurrent: '儲存目前專案至雲端',
      cloudEmpty: '尚無雲端儲存的專案。點擊「儲存目前專案至雲端」即可備份您的光雕場景。',
      cloudLoad: '載入', cloudDelete: '刪除',
      toastSavedCloud: '已儲存至 ARWISDOM 雲端！',
      toastLoadedCloud: '已從雲端載入專案',
      toastDeletedCloud: '已刪除雲端專案',
      toastUploadedR2: '素材已同步至 Cloudflare R2！',
      toastSignedIn: '已登入 — 已解鎖雲端同步與無浮水印投影輸出',
      toastSignedOut: '已登出帳號',
      genNames: {
        'gen-grid': '投影校正格線',
        'gen-arch': '建築光束掃描',
        'gen-tunnel': '動態幾何隧道',
        'gen-plasma': '流體極光',
        'gen-bars': '節奏光譜柱',
        'gen-stars': '星塵空間漂移'
      }
    },
    ja: {
      pageTitle: 'ARWISDOM ビデオマッピング・スタジオ — Studio Premium | madmadman.com',
      brandTitle: 'ビデオマッピング',
      quad: '四角形', tri: '三角形', circle: '円形', mask: 'マスク',
      playing: '再生中', paused: '一時停止',
      snap: 'スナップ', testGrid: '補正グリッド', stageGuide: '建物ガイド',
      cloudProjects: 'クラウド', cloudSave: 'クラウド保存',
      loadJson: 'JSON読込', saveJson: 'JSON保存',
      signIn: 'サインイン', signOut: 'サインアウト', output: '投影出力 ↗', exitOutput: '投影出力を終了',
      tabCanvas: 'キャンバス', tabLayers: 'レイヤー・素材', tabInspector: 'インスペクター',
      surfaces: 'サーフェス', mediaSources: 'メディア素材', addFile: '+ 追加', webcam: 'カメラ',
      cues: 'キュー / シーン', addCue: '+ キュー',
      inspector: 'インスペクター', dup: '複製', reset: '初期化', del: '削除',
      stageReference: 'ステージ参照画像', uploadPhoto: '写真を選択', opacity: '不透明度',
      shortcutsHint: '四隅をドラッグして変形 · 矢印キーで1px微調整（Shiftで10px）· マスク辺をダブルクリックで頂点追加',
      noSelection: 'キャンバスまたはレイヤーからサーフェスを選択すると、変形・素材・エッジブレンディング・色調を編集できます。',
      surfaceName: 'サーフェス名', blendMode: 'ブレンドモード',
      blendNormal: '通常', blendAdditive: '加算（光）', blendMultiply: '乗算',
      warpMesh: 'メッシュ曲面変形', perspective: '透視変換',
      edgeFeather: 'エッジフェザー（融合）', softEdge: 'エッジぼかし',
      top: '上辺', right: '右辺', bottom: '下辺', left: '左辺',
      uvTransform: 'UV 変換・トリミング', rot: '回転', flipH: '左右反転', flipV: '上下反転',
      cropX: '位置 X', cropY: '位置 Y', scaleW: '幅', scaleH: '高さ',
      colorFx: 'カラー・FX', bright: '明るさ', contrast: 'コントラスト', hue: '色相',
      maskHint: 'マスクの辺をダブルクリックすると頂点を追加できます。頂点を選択して Backspace で削除します。',
      cloudModalTitle: 'ARWISDOM Studio Premium クラウド',
      cloudGateTitle: 'プレミアム・クラウド同期と透かしなし投影出力を解除',
      cloudGateDesc: 'Googleアカウントでサインインすると、マッピングプロジェクトやキューをクラウド（Firestore + Cloudflare D1/R2）に保存でき、フルスクリーン投影出力の透かしが解除されます。',
      cloudSignInBtn: 'Google でサインイン（Studio Premium）',
      cloudNewProj: '+ 新規シーン', cloudSaveCurrent: '現在のプロジェクトを保存',
      cloudEmpty: 'クラウドに保存されたプロジェクトはまだありません。',
      cloudLoad: '読み込む', cloudDelete: '削除',
      toastSavedCloud: 'ARWISDOM クラウドに保存しました！',
      toastLoadedCloud: 'クラウドから読み込みました',
      toastDeletedCloud: 'クラウドプロジェクトを削除しました',
      toastUploadedR2: '素材を Cloudflare R2 に同期しました！',
      toastSignedIn: 'サインイン完了 — クラウド保存とクリーン出力が有効です',
      toastSignedOut: 'サインアウトしました',
      genNames: {
        'gen-grid': 'キャリブレーション格子',
        'gen-arch': 'ファサード光線',
        'gen-tunnel': 'キネティックトンネル',
        'gen-plasma': 'オーロラ流体',
        'gen-bars': 'パルススペクトラム',
        'gen-stars': 'スターフィールド'
      }
    }
  };

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang');
    if (q && VM_I18N[q]) return q;
    const saved = localStorage.getItem('arwisdom_lang');
    if (saved && VM_I18N[saved]) return saved;
    return 'en';
  }

  // =========================================================================
  // 2. CONSTANTS & STATE
  // =========================================================================
  const STAGE_W = 1280;
  const STAGE_H = 720;

  let nextSurfaceId = 1;
  let nextCueId = 1;

  const state = {
    lang: detectInitialLang(),
    projectId: null,
    projectCreatedAt: null,
    projectName: 'Architectural Facade',
    user: null,
    cloudProjects: [],
    surfaces: [],
    selectedId: null,
    selectedPointIdx: -1,
    playing: true,
    time: 0,
    snapEnabled: true,
    testGridGlobal: false,
    showRefGuide: true,
    refOpacity: 0.45,
    refImage: null,
    presentMode: false,
    cues: [],
    activeCueId: null,
    history: [],
    historyIndex: -1
  };

  function t(key) {
    return (VM_I18N[state.lang] && VM_I18N[state.lang][key]) || VM_I18N.en[key] || key;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('vm-toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function applyI18n() {
    document.title = t('pageTitle');
    document.documentElement.lang = state.lang;
    document.getElementById('ui-brand-title').textContent = t('brandTitle');
    document.getElementById('back-home-link').href = `/?lang=${encodeURIComponent(state.lang)}`;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key === 'playing') {
        el.textContent = state.playing ? t('playing') : t('paused');
      } else if (key === 'signIn') {
        el.textContent = state.user ? (state.user.displayName?.split(' ')[0] || t('signOut')) : t('signIn');
      } else {
        el.textContent = t(key);
      }
    });

    document.querySelectorAll('#vm-lang-switcher button').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    // Update localized names on built-in generators
    const genNames = VM_I18N[state.lang].genNames || VM_I18N.en.genNames;
    for (const [id, name] of Object.entries(genNames)) {
      if (mediaSources.has(id)) mediaSources.get(id).name = name;
    }

    renderMediaList();
    renderInspector();
    renderCloudModal();
  }

  // =========================================================================
  // 3. PROCEDURAL VIDEO GENERATORS + USER MEDIA REGISTRY
  // =========================================================================
  const mediaSources = new Map();

  function createGenCanvas(w = 512, h = 512) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return { canvas: c, ctx: c.getContext('2d') };
  }

  function registerProceduralSources() {
    const grid = createGenCanvas(512, 512);
    mediaSources.set('gen-grid', {
      id: 'gen-grid', name: 'Calibration Grid', type: 'generator', accent: '#22c55e',
      canvas: grid.canvas, ctx: grid.ctx,
      render(ctx, w, h, time) {
        ctx.fillStyle = '#090b10';
        ctx.fillRect(0, 0, w, h);
        const cells = 8;
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= cells; i++) {
          const x = (w / cells) * i, y = (h / cells) * i;
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(29, 91, 255, 0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(w, 0); ctx.lineTo(0, h); ctx.stroke();
        const r = w * 0.34;
        ctx.strokeStyle = '#D9F93B';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#22c55e';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(w / 2, h / 2, r * (0.4 + 0.1 * Math.sin(time * 2.5)), 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#FF3B1D';
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, w - 6, h - 6);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('TL', 14, 30);
        ctx.fillText('TR', w - 40, 30);
        ctx.fillText('BL', 14, h - 14);
        ctx.fillText('BR', w - 40, h - 14);
      }
    });

    const arch = createGenCanvas(512, 512);
    mediaSources.set('gen-arch', {
      id: 'gen-arch', name: 'Facade Beams', type: 'generator', accent: '#1D5BFF',
      canvas: arch.canvas, ctx: arch.ctx,
      render(ctx, w, h, time) {
        ctx.fillStyle = '#040812';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.18)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 12; i++) {
          const y = (h / 12) * i;
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        const sweepY = ((time * 140) % (h + 120)) - 60;
        const gradH = ctx.createLinearGradient(0, sweepY - 50, 0, sweepY + 50);
        gradH.addColorStop(0, 'rgba(29, 91, 255, 0)');
        gradH.addColorStop(0.5, 'rgba(125, 211, 252, 0.95)');
        gradH.addColorStop(1, 'rgba(29, 91, 255, 0)');
        ctx.fillStyle = gradH;
        ctx.fillRect(0, sweepY - 50, w, 100);

        const sweepX = ((time * 95 + 180) % (w + 100)) - 50;
        const gradV = ctx.createLinearGradient(sweepX - 40, 0, sweepX + 40, 0);
        gradV.addColorStop(0, 'rgba(255, 59, 29, 0)');
        gradV.addColorStop(0.5, 'rgba(255, 92, 57, 0.88)');
        gradV.addColorStop(1, 'rgba(255, 59, 29, 0)');
        ctx.fillStyle = gradV;
        ctx.fillRect(sweepX - 40, 0, 80, h);

        const pulse = 0.55 + 0.45 * Math.sin(time * 3.0);
        ctx.strokeStyle = `rgba(217, 249, 59, ${pulse})`;
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
      }
    });

    const tunnel = createGenCanvas(512, 512);
    mediaSources.set('gen-tunnel', {
      id: 'gen-tunnel', name: 'Kinetic Tunnel', type: 'generator', accent: '#FF3B1D',
      canvas: tunnel.canvas, ctx: tunnel.ctx,
      render(ctx, w, h, time) {
        ctx.fillStyle = '#07060a';
        ctx.fillRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2, count = 14;
        for (let i = 0; i < count; i++) {
          const p = ((i / count) + (time * 0.25)) % 1;
          const size = Math.pow(p, 2.1) * w * 1.15;
          const alpha = Math.sin(p * Math.PI);
          const hue = (15 + p * 185 + time * 25) % 360;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(time * 0.35 + p * 0.9);
          ctx.strokeStyle = `hsla(${hue}, 92%, 60%, ${alpha})`;
          ctx.lineWidth = 2 + p * 6;
          ctx.strokeRect(-size / 2, -size / 2, size, size);
          ctx.restore();
        }
      }
    });

    const plasma = createGenCanvas(256, 256);
    mediaSources.set('gen-plasma', {
      id: 'gen-plasma', name: 'Liquid Aurora', type: 'generator', accent: '#14b8a6',
      canvas: plasma.canvas, ctx: plasma.ctx,
      render(ctx, w, h, time) {
        const g1 = ctx.createRadialGradient(
          w * (0.5 + 0.3 * Math.cos(time * 0.9)),
          h * (0.5 + 0.3 * Math.sin(time * 0.7)),
          10, w * 0.5, h * 0.5, w * 0.85
        );
        g1.addColorStop(0, `hsl(${(170 + time * 30) % 360}, 85%, 55%)`);
        g1.addColorStop(0.5, `hsl(${(215 + time * 22) % 360}, 82%, 36%)`);
        g1.addColorStop(1, '#040914');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, w, h);

        ctx.globalCompositeOperation = 'screen';
        for (let i = 0; i < 3; i++) {
          const x = w * (0.5 + 0.32 * Math.sin(time * (0.6 + i * 0.25) + i * 2.1));
          const y = h * (0.5 + 0.32 * Math.cos(time * (0.5 + i * 0.2) + i * 1.4));
          const g = ctx.createRadialGradient(x, y, 4, x, y, w * 0.5);
          g.addColorStop(0, `hsla(${(30 + i * 110 + time * 40) % 360}, 95%, 62%, 0.75)`);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.globalCompositeOperation = 'source-over';
      }
    });

    const bars = createGenCanvas(512, 512);
    mediaSources.set('gen-bars', {
      id: 'gen-bars', name: 'Pulse Spectrum', type: 'generator', accent: '#ec4899',
      canvas: bars.canvas, ctx: bars.ctx,
      render(ctx, w, h, time) {
        ctx.fillStyle = '#09050c';
        ctx.fillRect(0, 0, w, h);
        const n = 16, bw = w / n;
        for (let i = 0; i < n; i++) {
          const v = 0.2 + 0.72 * Math.abs(Math.sin(time * 2.8 + i * 0.55) * Math.cos(time * 1.3 - i * 0.25));
          const bh = v * h * 0.85;
          const hue = (320 + i * 12 + time * 20) % 360;
          const grad = ctx.createLinearGradient(0, h, 0, h - bh);
          grad.addColorStop(0, `hsl(${hue}, 90%, 45%)`);
          grad.addColorStop(1, `hsl(${(hue + 40) % 360}, 95%, 70%)`);
          ctx.fillStyle = grad;
          ctx.fillRect(i * bw + 4, h - bh, bw - 8, bh);
        }
      }
    });

    const stars = createGenCanvas(512, 512);
    const starSeeds = Array.from({ length: 120 }, () => ({
      x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random()
    }));
    mediaSources.set('gen-stars', {
      id: 'gen-stars', name: 'Spatial Drift', type: 'generator', accent: '#D9F93B',
      canvas: stars.canvas, ctx: stars.ctx,
      render(ctx, w, h, time) {
        ctx.fillStyle = 'rgba(4, 6, 12, 0.45)';
        ctx.fillRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2;
        for (const s of starSeeds) {
          const z = ((s.z - time * 0.22) % 1 + 1) % 1;
          const k = 1 / (z + 0.08);
          const sx = cx + s.x * k * w * 0.22;
          const sy = cy + s.y * k * h * 0.22;
          const r = Math.max(1, (1 - z) * 4.5);
          ctx.fillStyle = `rgba(226, 232, 240, ${1 - z})`;
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });
  }

  // =========================================================================
  // 4. EXACT 3x3 HOMOGRAPHY & POLYGON TRIANGULATION
  // =========================================================================
  function computeUnitToQuadHomography(p0, p1, p2, p3) {
    const dx1 = p1.x - p2.x, dx2 = p3.x - p2.x, dx3 = p0.x - p1.x + p2.x - p3.x;
    const dy1 = p1.y - p2.y, dy2 = p3.y - p2.y, dy3 = p0.y - p1.y + p2.y - p3.y;
    const det = dx1 * dy2 - dx2 * dy1;
    if (Math.abs(det) < 1e-8) return [1, 0, 0, 0, 1, 0, 0, 0, 1];
    const g = (dx3 * dy2 - dx2 * dy3) / det;
    const h = (dx1 * dy3 - dx3 * dy1) / det;
    return [
      p1.x - p0.x + g * p1.x, p3.x - p0.x + h * p3.x, p0.x,
      p1.y - p0.y + g * p1.y, p3.y - p0.y + h * p3.y, p0.y,
      g, h, 1
    ];
  }

  function invert3x3RowMajorToColMajor(m) {
    const [a, b, c, d, e, f, g, h, i] = m;
    const A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g;
    const D = -(b * i - c * h), E = a * i - c * g, F = -(a * h - b * g);
    const G = b * f - c * e, H = -(a * f - c * d), I = a * e - b * d;
    const det = a * A + b * B + c * C;
    if (Math.abs(det) < 1e-10) return new Float32Array([1,0,0, 0,1,0, 0,0,1]);
    const inv = 1.0 / det;
    return new Float32Array([A*inv, B*inv, C*inv, D*inv, E*inv, F*inv, G*inv, H*inv, I*inv]);
  }

  function buildMeshGridPoints(corners, cols, rows) {
    const pts = [];
    for (let r = 0; r <= rows; r++) {
      const v = r / rows;
      for (let c = 0; c <= cols; c++) {
        const u = c / cols;
        const topX = corners[0].x + (corners[1].x - corners[0].x) * u;
        const topY = corners[0].y + (corners[1].y - corners[0].y) * u;
        const botX = corners[3].x + (corners[2].x - corners[3].x) * u;
        const botY = corners[3].y + (corners[2].y - corners[3].y) * u;
        pts.push({ x: topX + (botX - topX) * v, y: topY + (botY - topY) * v });
      }
    }
    return pts;
  }

  function triangulatePolygon(pts) {
    if (pts.length < 3) return [];
    const indices = pts.map((_, i) => i);
    let area = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      area += (a.x * b.y - b.x * a.y);
    }
    if (area < 0) indices.reverse();
    const tris = [];
    let guard = 0;
    while (indices.length > 3 && guard++ < 500) {
      let found = false;
      for (let i = 0; i < indices.length; i++) {
        const i0 = indices[(i - 1 + indices.length) % indices.length];
        const i1 = indices[i];
        const i2 = indices[(i + 1) % indices.length];
        const a = pts[i0], b = pts[i1], c = pts[i2];
        if ((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) <= 0) continue;
        let contains = false;
        for (const idx of indices) {
          if (idx === i0 || idx === i1 || idx === i2) continue;
          if (pointInTriangle(pts[idx], a, b, c)) { contains = true; break; }
        }
        if (!contains) {
          tris.push(i0, i1, i2);
          indices.splice(i, 1);
          found = true;
          break;
        }
      }
      if (!found) break;
    }
    if (indices.length === 3) tris.push(indices[0], indices[1], indices[2]);
    return tris;
  }

  function pointInTriangle(p, a, b, c) {
    const v0x = c.x - a.x, v0y = c.y - a.y;
    const v1x = b.x - a.x, v1y = b.y - a.y;
    const v2x = p.x - a.x, v2y = p.y - a.y;
    const dot00 = v0x * v0x + v0y * v0y, dot01 = v0x * v1x + v0y * v1y, dot02 = v0x * v2x + v0y * v2y;
    const dot11 = v1x * v1x + v1y * v1y, dot12 = v1x * v2x + v1y * v2y;
    const denom = dot00 * dot11 - dot01 * dot01;
    if (Math.abs(denom) < 1e-10) return false;
    const inv = 1 / denom;
    const u = (dot11 * dot02 - dot01 * dot12) * inv;
    const v = (dot00 * dot12 - dot01 * dot02) * inv;
    return u >= 0 && v >= 0 && (u + v) <= 1;
  }

  function pointInPolygon(px, py, pts) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i].x, yi = pts[i].y, xj = pts[j].x, yj = pts[j].y;
      const intersect = ((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi + 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  // =========================================================================
  // 5. WEBGL PROJECTION ENGINE
  // =========================================================================
  const glCanvas = document.getElementById('gl-canvas');
  glCanvas.width = STAGE_W;
  glCanvas.height = STAGE_H;
  const gl = glCanvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: true });

  const VS_SRC = `
    attribute vec2 aPos;
    attribute vec2 aUv;
    uniform vec2 uRes;
    varying vec2 vScreenPos;
    varying vec2 vUv;
    void main() {
      vScreenPos = aPos;
      vUv = aUv;
      vec2 clip = (aPos / uRes) * 2.0 - 1.0;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    }
  `;

  const FS_SRC = `
    precision highp float;
    uniform sampler2D uTex;
    uniform int uMode;
    uniform mat3 uInvH;
    uniform float uOpacity;
    uniform vec4 uFeather;
    uniform vec4 uUvRect;
    uniform float uUvRot;
    uniform vec2 uFlip;
    uniform float uBrightness;
    uniform float uContrast;
    uniform float uHue;
    uniform vec3 uTint;

    varying vec2 vScreenPos;
    varying vec2 vUv;

    vec3 hueShift(vec3 col, float angle) {
      const vec3 k = vec3(0.57735, 0.57735, 0.57735);
      float cosA = cos(angle);
      return col * cosA + cross(k, col) * sin(angle) + k * dot(k, col) * (1.0 - cosA);
    }

    void main() {
      if (uMode == 3) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, uOpacity);
        return;
      }
      vec2 uv = vUv;
      if (uMode == 0 || uMode == 2) {
        vec3 p = uInvH * vec3(vScreenPos, 1.0);
        uv = p.xy / p.z;
      }
      float edgeAlpha = 1.0;
      if (uMode == 2) {
        float dist = length((uv - 0.5) * 2.0);
        float soft = max(0.01, uFeather.x);
        edgeAlpha = 1.0 - smoothstep(1.0 - soft, 1.0, dist);
        if (edgeAlpha <= 0.001) discard;
      } else {
        if (uFeather.w > 0.001) edgeAlpha *= smoothstep(0.0, uFeather.w, uv.x);
        if (uFeather.y > 0.001) edgeAlpha *= smoothstep(0.0, uFeather.y, 1.0 - uv.x);
        if (uFeather.x > 0.001) edgeAlpha *= smoothstep(0.0, uFeather.x, uv.y);
        if (uFeather.z > 0.001) edgeAlpha *= smoothstep(0.0, uFeather.z, 1.0 - uv.y);
      }
      vec2 suv = uv;
      if (uFlip.x > 0.5) suv.x = 1.0 - suv.x;
      if (uFlip.y > 0.5) suv.y = 1.0 - suv.y;
      if (uUvRot > 45.0 && uUvRot < 135.0) suv = vec2(1.0 - suv.y, suv.x);
      else if (uUvRot >= 135.0 && uUvRot < 225.0) suv = vec2(1.0 - suv.x, 1.0 - suv.y);
      else if (uUvRot >= 225.0) suv = vec2(suv.y, 1.0 - suv.x);
      suv = uUvRect.xy + suv * uUvRect.zw;

      vec4 tex = texture2D(uTex, clamp(suv, 0.0, 1.0));
      vec3 col = (tex.rgb - 0.5) * uContrast + 0.5;
      col *= uBrightness;
      if (abs(uHue) > 0.001) col = hueShift(col, uHue);
      col *= uTint;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), tex.a * uOpacity * edgeAlpha);
    }
  `;

  function compileShader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }

  const program = gl.createProgram();
  gl.attachShader(program, compileShader(gl.VERTEX_SHADER, VS_SRC));
  gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, FS_SRC));
  gl.linkProgram(program);
  gl.useProgram(program);

  const locs = {
    aPos: gl.getAttribLocation(program, 'aPos'),
    aUv: gl.getAttribLocation(program, 'aUv'),
    uRes: gl.getUniformLocation(program, 'uRes'),
    uTex: gl.getUniformLocation(program, 'uTex'),
    uMode: gl.getUniformLocation(program, 'uMode'),
    uInvH: gl.getUniformLocation(program, 'uInvH'),
    uOpacity: gl.getUniformLocation(program, 'uOpacity'),
    uFeather: gl.getUniformLocation(program, 'uFeather'),
    uUvRect: gl.getUniformLocation(program, 'uUvRect'),
    uUvRot: gl.getUniformLocation(program, 'uUvRot'),
    uFlip: gl.getUniformLocation(program, 'uFlip'),
    uBrightness: gl.getUniformLocation(program, 'uBrightness'),
    uContrast: gl.getUniformLocation(program, 'uContrast'),
    uHue: gl.getUniformLocation(program, 'uHue'),
    uTint: gl.getUniformLocation(program, 'uTint')
  };

  const posBuf = gl.createBuffer();
  const uvBuf = gl.createBuffer();
  const glTextures = new Map();

  function getOrCreateTexture(sourceId) {
    if (!glTextures.has(sourceId)) {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      glTextures.set(sourceId, tex);
    }
    return glTextures.get(sourceId);
  }

  function uploadSourceTextures() {
    for (const [id, src] of mediaSources.entries()) {
      const tex = getOrCreateTexture(id);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      if (src.type === 'generator') {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src.canvas);
      } else if ((src.type === 'video' || src.type === 'webcam') && src.el && src.el.readyState >= 2) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src.el);
      } else if (src.type === 'image' && src.el && src.el.complete && !src._uploaded) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src.el);
        src._uploaded = true;
      }
    }
  }

  function hexToRgbNorm(hex) {
    const h = (hex || '#ffffff').replace('#', '');
    return [
      parseInt(h.substring(0, 2), 16) / 255,
      parseInt(h.substring(2, 4), 16) / 255,
      parseInt(h.substring(4, 6), 16) / 255
    ];
  }

  function renderWebGL() {
    gl.viewport(0, 0, STAGE_W, STAGE_H);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.uniform2f(locs.uRes, STAGE_W, STAGE_H);

    for (const s of state.surfaces) {
      if (!s.visible) continue;
      gl.enable(gl.BLEND);
      if (s.blendMode === 'additive') gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      else if (s.blendMode === 'multiply') gl.blendFunc(gl.DST_COLOR, gl.ONE_MINUS_SRC_ALPHA);
      else gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      const srcId = state.testGridGlobal && s.type !== 'mask' ? 'gen-grid' : s.sourceId;
      const tex = getOrCreateTexture(mediaSources.has(srcId) ? srcId : 'gen-grid');
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(locs.uTex, 0);

      gl.uniform1f(locs.uOpacity, s.opacity);
      gl.uniform4f(locs.uFeather, s.feather.top, s.feather.right, s.feather.bottom, s.feather.left);
      gl.uniform4f(locs.uUvRect, s.uvCrop.x, s.uvCrop.y, s.uvCrop.w, s.uvCrop.h);
      gl.uniform1f(locs.uUvRot, s.uvRot || 0);
      gl.uniform2f(locs.uFlip, s.flipX ? 1 : 0, s.flipY ? 1 : 0);
      gl.uniform1f(locs.uBrightness, s.brightness);
      gl.uniform1f(locs.uContrast, s.contrast);
      gl.uniform1f(locs.uHue, (s.hue * Math.PI) / 180);
      const tint = hexToRgbNorm(s.tint);
      gl.uniform3f(locs.uTint, tint[0], tint[1], tint[2]);

      let positions = [], uvs = [];
      if (s.type === 'quad' && s.meshCols === 1 && s.meshRows === 1) {
        const [p0, p1, p2, p3] = s.points;
        gl.uniformMatrix3fv(locs.uInvH, false, invert3x3RowMajorToColMajor(computeUnitToQuadHomography(p0, p1, p2, p3)));
        gl.uniform1i(locs.uMode, 0);
        positions = [p0.x, p0.y, p1.x, p1.y, p2.x, p2.y, p0.x, p0.y, p2.x, p2.y, p3.x, p3.y];
        uvs = [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1];
      } else if (s.type === 'quad') {
        gl.uniform1i(locs.uMode, 1);
        const cols = s.meshCols, rows = s.meshRows, stride = cols + 1;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const p00 = s.points[r * stride + c], p10 = s.points[r * stride + c + 1];
            const p11 = s.points[(r + 1) * stride + c + 1], p01 = s.points[(r + 1) * stride + c];
            const u0 = c / cols, u1 = (c + 1) / cols, v0 = r / rows, v1 = (r + 1) / rows;
            positions.push(p00.x, p00.y, p10.x, p10.y, p11.x, p11.y, p00.x, p00.y, p11.x, p11.y, p01.x, p01.y);
            uvs.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
          }
        }
      } else if (s.type === 'circle') {
        const [p0, p1, p2, p3] = s.points;
        gl.uniformMatrix3fv(locs.uInvH, false, invert3x3RowMajorToColMajor(computeUnitToQuadHomography(p0, p1, p2, p3)));
        gl.uniform1i(locs.uMode, 2);
        positions = [p0.x, p0.y, p1.x, p1.y, p2.x, p2.y, p0.x, p0.y, p2.x, p2.y, p3.x, p3.y];
        uvs = [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1];
      } else if (s.type === 'triangle') {
        gl.uniform1i(locs.uMode, 1);
        const [p0, p1, p2] = s.points;
        positions = [p0.x, p0.y, p1.x, p1.y, p2.x, p2.y];
        uvs = [0.5, 0, 1, 1, 0, 1];
      } else if (s.type === 'mask') {
        gl.uniform1i(locs.uMode, 3);
        const tris = triangulatePolygon(s.points);
        for (const idx of tris) {
          positions.push(s.points[idx].x, s.points[idx].y);
          uvs.push(0, 0);
        }
      }

      if (!positions.length) continue;
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(locs.aPos);
      gl.vertexAttribPointer(locs.aPos, 2, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uvs), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(locs.aUv);
      gl.vertexAttribPointer(locs.aUv, 2, gl.FLOAT, false, 0, 0);

      gl.drawArrays(gl.TRIANGLES, 0, positions.length / 2);
    }
  }

  // =========================================================================
  // 6. STAGE REFERENCE & 2D INTERACTIVE VECTOR OVERLAY
  // =========================================================================
  const refCanvas = document.getElementById('ref-canvas');
  refCanvas.width = STAGE_W;
  refCanvas.height = STAGE_H;
  const refCtx = refCanvas.getContext('2d');

  const uiCanvas = document.getElementById('ui-canvas');
  uiCanvas.width = STAGE_W;
  uiCanvas.height = STAGE_H;
  const uiCtx = uiCanvas.getContext('2d');

  function renderReferenceGuide() {
    refCtx.clearRect(0, 0, STAGE_W, STAGE_H);
    if (!state.showRefGuide || state.presentMode) return;
    refCtx.save();
    refCtx.globalAlpha = state.refOpacity;
    if (state.refImage) {
      const scale = Math.min(STAGE_W / state.refImage.width, STAGE_H / state.refImage.height);
      const dw = state.refImage.width * scale, dh = state.refImage.height * scale;
      refCtx.drawImage(state.refImage, (STAGE_W - dw) / 2, (STAGE_H - dh) / 2, dw, dh);
    } else {
      refCtx.fillStyle = '#0d111a';
      refCtx.fillRect(0, 0, STAGE_W, STAGE_H);
      refCtx.strokeStyle = '#475569';
      refCtx.lineWidth = 2;
      refCtx.beginPath(); refCtx.moveTo(0, 620); refCtx.lineTo(STAGE_W, 620); refCtx.stroke();
      refCtx.fillStyle = '#161e2e';
      refCtx.fillRect(420, 140, 440, 480); refCtx.strokeRect(420, 140, 440, 480);
      refCtx.beginPath(); refCtx.moveTo(640, 50); refCtx.lineTo(880, 140); refCtx.lineTo(400, 140); refCtx.closePath();
      refCtx.fillStyle = '#1b2538'; refCtx.fill(); refCtx.stroke();
      refCtx.beginPath(); refCtx.moveTo(150, 210); refCtx.lineTo(420, 160); refCtx.lineTo(420, 620); refCtx.lineTo(150, 575); refCtx.closePath();
      refCtx.fillStyle = '#121926'; refCtx.fill(); refCtx.stroke();
      refCtx.beginPath(); refCtx.moveTo(860, 160); refCtx.lineTo(1130, 210); refCtx.lineTo(1130, 575); refCtx.lineTo(860, 620); refCtx.closePath();
      refCtx.fill(); refCtx.stroke();
      refCtx.beginPath(); refCtx.arc(640, 300, 75, 0, Math.PI * 2); refCtx.stroke();
      refCtx.fillStyle = '#090c12'; refCtx.fillRect(585, 455, 110, 165); refCtx.strokeRect(585, 455, 110, 165);
    }
    refCtx.restore();
  }

  let activeSnapLines = [];

  function renderUIOverlay() {
    uiCtx.clearRect(0, 0, STAGE_W, STAGE_H);
    if (state.presentMode) return;

    if (activeSnapLines.length) {
      uiCtx.save();
      uiCtx.strokeStyle = '#D9F93B';
      uiCtx.lineWidth = 1;
      uiCtx.setLineDash([4, 4]);
      for (const l of activeSnapLines) {
        uiCtx.beginPath(); uiCtx.moveTo(l.x1, l.y1); uiCtx.lineTo(l.x2, l.y2); uiCtx.stroke();
      }
      uiCtx.restore();
    }

    for (const s of state.surfaces) {
      if (!s.visible) continue;
      const isSelected = s.id === state.selectedId;
      const color = s.type === 'mask'
        ? (isSelected ? '#FF3B1D' : 'rgba(255, 59, 29, 0.45)')
        : (isSelected ? '#D9F93B' : 'rgba(255, 255, 255, 0.28)');

      uiCtx.save();
      uiCtx.strokeStyle = color;
      uiCtx.lineWidth = isSelected ? 2 : 1;

      if (s.type === 'quad' && (s.meshCols > 1 || s.meshRows > 1)) {
        const cols = s.meshCols, rows = s.meshRows, stride = cols + 1;
        for (let r = 0; r <= rows; r++) {
          uiCtx.beginPath();
          for (let c = 0; c <= cols; c++) {
            const p = s.points[r * stride + c];
            if (c === 0) uiCtx.moveTo(p.x, p.y); else uiCtx.lineTo(p.x, p.y);
          }
          uiCtx.stroke();
        }
        for (let c = 0; c <= cols; c++) {
          uiCtx.beginPath();
          for (let r = 0; r <= rows; r++) {
            const p = s.points[r * stride + c];
            if (r === 0) uiCtx.moveTo(p.x, p.y); else uiCtx.lineTo(p.x, p.y);
          }
          uiCtx.stroke();
        }
      } else {
        uiCtx.beginPath();
        s.points.forEach((p, idx) => { if (idx === 0) uiCtx.moveTo(p.x, p.y); else uiCtx.lineTo(p.x, p.y); });
        uiCtx.closePath();
        if (s.type === 'mask') uiCtx.setLineDash([6, 4]);
        uiCtx.stroke();
        uiCtx.setLineDash([]);
      }

      if (isSelected && !s.locked) {
        const labels = s.type === 'quad' && s.meshCols === 1 ? ['TL', 'TR', 'BR', 'BL'] : null;
        s.points.forEach((p, idx) => {
          const activePt = idx === state.selectedPointIdx;
          uiCtx.beginPath();
          uiCtx.arc(p.x, p.y, activePt ? 8 : 6, 0, Math.PI * 2);
          uiCtx.fillStyle = activePt ? '#FF3B1D' : '#141413';
          uiCtx.fill();
          uiCtx.lineWidth = 2;
          uiCtx.strokeStyle = activePt ? '#ffffff' : color;
          uiCtx.stroke();
          if (labels && labels[idx]) {
            uiCtx.fillStyle = 'rgba(20, 20, 19, 0.88)';
            uiCtx.fillRect(p.x + 9, p.y - 11, 22, 16);
            uiCtx.fillStyle = '#D9F93B';
            uiCtx.font = 'bold 11px monospace';
            uiCtx.fillText(labels[idx], p.x + 12, p.y + 1);
          }
        });
      }
      uiCtx.restore();
    }
  }

  // =========================================================================
  // 7. SURFACE FACTORY & DEFAULT SCENE
  // =========================================================================
  function createSurface(type, custom = {}) {
    const id = 'surf-' + (nextSurfaceId++);
    let points = [];
    if (custom.points) {
      points = custom.points.map((p) => ({ x: p.x, y: p.y }));
    } else if (type === 'quad' || type === 'circle') {
      const cx = STAGE_W / 2 + (Math.random() - 0.5) * 80;
      const cy = STAGE_H / 2 + (Math.random() - 0.5) * 60;
      const hw = type === 'circle' ? 110 : 180;
      const hh = type === 'circle' ? 110 : 120;
      points = [
        { x: cx - hw, y: cy - hh }, { x: cx + hw, y: cy - hh },
        { x: cx + hw, y: cy + hh }, { x: cx - hw, y: cy + hh }
      ];
    } else if (type === 'triangle') {
      points = [{ x: STAGE_W / 2, y: 180 }, { x: STAGE_W / 2 + 180, y: 460 }, { x: STAGE_W / 2 - 180, y: 460 }];
    } else if (type === 'mask') {
      points = [
        { x: STAGE_W / 2 - 70, y: STAGE_H / 2 - 70 }, { x: STAGE_W / 2 + 70, y: STAGE_H / 2 - 70 },
        { x: STAGE_W / 2 + 70, y: STAGE_H / 2 + 70 }, { x: STAGE_W / 2 - 70, y: STAGE_H / 2 + 70 }
      ];
    }
    return {
      id,
      name: custom.name || `${type.charAt(0).toUpperCase() + type.slice(1)} ${nextSurfaceId - 1}`,
      type,
      visible: true,
      locked: false,
      points,
      meshCols: custom.meshCols || 1,
      meshRows: custom.meshRows || 1,
      sourceId: custom.sourceId || 'gen-arch',
      opacity: custom.opacity ?? 1.0,
      blendMode: custom.blendMode || 'normal',
      feather: custom.feather || { top: 0, right: 0, bottom: 0, left: 0 },
      uvCrop: custom.uvCrop || { x: 0, y: 0, w: 1, h: 1 },
      uvRot: custom.uvRot || 0,
      flipX: custom.flipX || false,
      flipY: custom.flipY || false,
      brightness: custom.brightness ?? 1.0,
      contrast: custom.contrast ?? 1.0,
      hue: custom.hue ?? 0,
      tint: custom.tint || '#ffffff'
    };
  }

  function loadDefaultScene() {
    state.projectId = null;
    state.projectCreatedAt = null;
    state.projectName = 'Architectural Facade';
    document.getElementById('project-name-input').value = state.projectName;
    state.cues = [];
    state.surfaces = [
      createSurface('quad', {
        name: 'Center Facade', sourceId: 'gen-arch',
        points: [{ x: 420, y: 140 }, { x: 860, y: 140 }, { x: 860, y: 620 }, { x: 420, y: 620 }]
      }),
      createSurface('quad', {
        name: 'Left Wing', sourceId: 'gen-plasma',
        points: [{ x: 150, y: 210 }, { x: 420, y: 160 }, { x: 420, y: 620 }, { x: 150, y: 575 }],
        feather: { top: 0.02, right: 0.04, bottom: 0.02, left: 0.02 }
      }),
      createSurface('quad', {
        name: 'Right Wing', sourceId: 'gen-plasma', flipX: true,
        points: [{ x: 860, y: 160 }, { x: 1130, y: 210 }, { x: 1130, y: 575 }, { x: 860, y: 620 }],
        feather: { top: 0.02, right: 0.02, bottom: 0.02, left: 0.04 }
      }),
      createSurface('triangle', {
        name: 'Roof Pediment', sourceId: 'gen-stars',
        points: [{ x: 640, y: 50 }, { x: 880, y: 140 }, { x: 400, y: 140 }]
      }),
      createSurface('circle', {
        name: 'Rose Medallion', sourceId: 'gen-tunnel', blendMode: 'additive',
        points: [{ x: 565, y: 225 }, { x: 715, y: 225 }, { x: 715, y: 375 }, { x: 565, y: 375 }],
        feather: { top: 0.08, right: 0, bottom: 0, left: 0 }
      }),
      createSurface('mask', {
        name: 'Doorway Mask',
        points: [{ x: 585, y: 455 }, { x: 695, y: 455 }, { x: 695, y: 620 }, { x: 585, y: 620 }]
      })
    ];
    state.selectedId = state.surfaces[0].id;
    pushHistory();
    saveCue('Facade Intro');
  }

  // =========================================================================
  // 8. HISTORY & CUES
  // =========================================================================
  function snapshotSurfaces() { return JSON.parse(JSON.stringify(state.surfaces)); }

  function pushHistory() {
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(snapshotSurfaces());
    if (state.history.length > 50) state.history.shift();
    state.historyIndex = state.history.length - 1;
    updateUndoButtons();
  }

  function undo() {
    if (state.historyIndex <= 0) return;
    state.historyIndex--;
    state.surfaces = JSON.parse(JSON.stringify(state.history[state.historyIndex]));
    ensureValidSelection();
    syncAllUI();
  }

  function redo() {
    if (state.historyIndex >= state.history.length - 1) return;
    state.historyIndex++;
    state.surfaces = JSON.parse(JSON.stringify(state.history[state.historyIndex]));
    ensureValidSelection();
    syncAllUI();
  }

  function updateUndoButtons() {
    document.getElementById('btn-undo').disabled = state.historyIndex <= 0;
    document.getElementById('btn-redo').disabled = state.historyIndex >= state.history.length - 1;
  }

  function saveCue(label) {
    const id = 'cue-' + (nextCueId++);
    state.cues.push({ id, name: label || `Cue ${state.cues.length + 1}`, surfaces: snapshotSurfaces() });
    state.activeCueId = id;
    renderCueList();
  }

  function recallCue(cueId) {
    const cue = state.cues.find((c) => c.id === cueId);
    if (!cue) return;
    state.surfaces = JSON.parse(JSON.stringify(cue.surfaces));
    state.activeCueId = cueId;
    ensureValidSelection();
    pushHistory();
    syncAllUI();
  }

  function ensureValidSelection() {
    if (!state.surfaces.find((s) => s.id === state.selectedId)) {
      state.selectedId = state.surfaces[0]?.id || null;
      state.selectedPointIdx = -1;
    }
  }

  // =========================================================================
  // 9. CLOUD SYNC (FIREBASE AUTH + FIRESTORE + CLOUDFLARE D1/R2)
  // =========================================================================
  function serializeProject() {
    return JSON.stringify({
      version: 1,
      app: 'ARWISDOM-VideoMapping',
      name: state.projectName,
      surfaces: state.surfaces,
      cues: state.cues
    });
  }

  function hydrateProject(jsonStr, meta = {}) {
    const data = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
    if (!Array.isArray(data.surfaces)) throw new Error('Invalid project data');
    state.surfaces = data.surfaces;
    state.cues = Array.isArray(data.cues) ? data.cues : [];
    state.projectId = meta.id || null;
    state.projectCreatedAt = meta.createdAt || null;
    state.projectName = meta.name || data.name || 'Untitled Mapping';
    document.getElementById('project-name-input').value = state.projectName;
    ensureValidSelection();
    pushHistory();
    syncAllUI();
  }

  async function saveToCloud() {
    const fb = window.ARWISDOM_FIREBASE;
    if (!fb) {
      openCloudModal();
      return;
    }
    if (!state.user) {
      openCloudModal();
      return;
    }
    const projectJson = serializeProject();
    try {
      const res = await fb.saveMappingProject({
        id: state.projectId,
        name: state.projectName,
        lang: state.lang,
        projectJson,
        surfaceCount: state.surfaces.length,
        createdAt: state.projectCreatedAt
      });
      if (res) {
        state.projectId = res.id;
        state.projectCreatedAt = res.createdAt;
        // Best-effort mirror to Cloudflare D1 when hosted on madmadman.com Worker
        fetch('/api/mapping-projects', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            id: res.id,
            ownerId: state.user.uid,
            ownerEmail: state.user.email || '',
            name: state.projectName,
            lang: state.lang,
            projectJson,
            surfaceCount: state.surfaces.length
          })
        }).catch(() => {});
        showToast(t('toastSavedCloud'));
        updateCloudStatusBadge();
      }
    } catch (err) {
      console.error('Cloud save failed:', err);
      showToast('Cloud save error — check console');
    }
  }

  async function deleteFromCloud(projectId) {
    const fb = window.ARWISDOM_FIREBASE;
    if (!fb || !state.user) return;
    await fb.deleteMappingProject(projectId);
    if (state.projectId === projectId) {
      state.projectId = null;
      state.projectCreatedAt = null;
    }
    fetch(`/api/mapping-projects/${encodeURIComponent(projectId)}?ownerId=${encodeURIComponent(state.user.uid)}`, {
      method: 'DELETE'
    }).catch(() => {});
    showToast(t('toastDeletedCloud'));
  }

  function openCloudModal() {
    document.getElementById('cloud-modal-backdrop').classList.add('open');
    renderCloudModal();
  }

  function closeCloudModal() {
    document.getElementById('cloud-modal-backdrop').classList.remove('open');
  }

  function updateCloudStatusBadge() {
    const el = document.getElementById('status-cloud-badge');
    if (state.user) {
      el.textContent = state.projectId ? `☁ ${state.user.email} · Synced` : `☁ ${state.user.email}`;
    } else {
      el.textContent = 'LOCAL PREVIEW';
    }
  }

  function renderCloudModal() {
    const body = document.getElementById('cloud-modal-body');
    const userLine = document.getElementById('cloud-user-line');

    if (!state.user) {
      userLine.textContent = 'STUDIO PREMIUM · CLOUD SYNC & CLEAN OUTPUT';
      body.innerHTML = `
        <div style="border:1.5px solid var(--ink);background:var(--surface);border-radius:12px;padding:14px;">
          <h3 style="margin:0 0 6px;font-size:15px;">${escapeHtml(t('cloudGateTitle'))}</h3>
          <p style="margin:0 0 12px;color:var(--muted);line-height:1.5;">${escapeHtml(t('cloudGateDesc'))}</p>
          <button id="modal-signin-btn" class="vm-btn vm-btn-citrus" style="width:100%;justify-content:center;padding:10px 14px;font-size:12.5px;">
            ${escapeHtml(t('cloudSignInBtn'))}
          </button>
        </div>
      `;
      document.getElementById('modal-signin-btn').addEventListener('click', triggerGoogleSignIn);
      return;
    }

    userLine.textContent = `${state.user.displayName || ''} · ${state.user.email || ''}`;
    const listHtml = state.cloudProjects.length
      ? state.cloudProjects.map((p) => `
          <div class="cloud-proj-card">
            <div style="min-width:0;flex:1;">
              <div style="font-weight:800;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(p.name)}</div>
              <div class="mono" style="font-size:10.5px;color:var(--muted);">${p.surfaceCount || 0} surfaces · ${(p.updatedAt || '').slice(0, 16).replace('T', ' ')}</div>
            </div>
            <div style="display:flex;gap:5px;flex-shrink:0;">
              <button data-load-proj="${escapeHtml(p.id)}" class="vm-btn vm-btn-sm vm-btn-cobalt">${escapeHtml(t('cloudLoad'))}</button>
              <button data-del-proj="${escapeHtml(p.id)}" class="vm-btn vm-btn-sm vm-btn-red">${escapeHtml(t('cloudDelete'))}</button>
            </div>
          </div>
        `).join('')
      : `<div style="padding:18px;text-align:center;color:var(--muted);border:1.5px dashed rgba(20,20,19,0.25);border-radius:10px;">${escapeHtml(t('cloudEmpty'))}</div>`;

    body.innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button id="modal-save-now" class="vm-btn vm-btn-citrus" style="flex:1;justify-content:center;padding:8px;">${escapeHtml(t('cloudSaveCurrent'))}</button>
        <button id="modal-new-scene" class="vm-btn" style="padding:8px;">${escapeHtml(t('cloudNewProj'))}</button>
        <button id="modal-signout" class="vm-btn" style="padding:8px;">${escapeHtml(t('signOut'))}</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">${listHtml}</div>
    `;

    document.getElementById('modal-save-now').addEventListener('click', saveToCloud);
    document.getElementById('modal-new-scene').addEventListener('click', () => {
      loadDefaultScene();
      closeCloudModal();
    });
    document.getElementById('modal-signout').addEventListener('click', async () => {
      if (window.ARWISDOM_FIREBASE) {
        await window.ARWISDOM_FIREBASE.signOutUser();
        showToast(t('toastSignedOut'));
      }
    });

    body.querySelectorAll('[data-load-proj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const proj = state.cloudProjects.find((p) => p.id === btn.dataset.loadProj);
        if (proj) {
          hydrateProject(proj.projectJson, { id: proj.id, name: proj.name, createdAt: proj.createdAt });
          showToast(t('toastLoadedCloud'));
          closeCloudModal();
        }
      });
    });

    body.querySelectorAll('[data-del-proj]').forEach((btn) => {
      btn.addEventListener('click', () => deleteFromCloud(btn.dataset.delProj));
    });
  }

  async function triggerGoogleSignIn() {
    const fb = window.ARWISDOM_FIREBASE;
    if (!fb) {
      showToast('Firebase client not loaded');
      return;
    }
    try {
      const u = await fb.signInWithGoogle();
      if (u) showToast(t('toastSignedIn'));
    } catch (err) {
      console.error('Google sign-in error:', err);
      showToast('Sign-in cancelled or blocked');
    }
  }

  function initFirebaseSync() {
    const fb = window.ARWISDOM_FIREBASE;
    if (!fb || !fb.subscribeMappingProjects) return;
    fb.subscribeMappingProjects({
      onAuthChange(user) {
        state.user = user || null;
        document.body.classList.toggle('unauthenticated', !state.user);
        updateCloudStatusBadge();
        applyI18n();
      },
      onProjects(docs) {
        state.cloudProjects = docs || [];
        renderCloudModal();
      }
    });
  }

  // =========================================================================
  // 10. POINTER INTERACTION & SNAPPING
  // =========================================================================
  let dragMode = null;
  let dragStart = { x: 0, y: 0 };
  let dragOrigPoints = [];

  function getStageCoords(e) {
    const rect = uiCanvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * STAGE_W,
      y: ((e.clientY - rect.top) / rect.height) * STAGE_H
    };
  }

  function findHitPoint(x, y, surface) {
    if (!surface || !surface.visible || surface.locked) return -1;
    for (let i = 0; i < surface.points.length; i++) {
      if (Math.hypot(surface.points[i].x - x, surface.points[i].y - y) <= 14) return i;
    }
    return -1;
  }

  function getSurfaceOuterPoly(s) {
    if (s.type === 'quad' && (s.meshCols > 1 || s.meshRows > 1)) {
      const cols = s.meshCols, rows = s.meshRows, stride = cols + 1, poly = [];
      for (let c = 0; c <= cols; c++) poly.push(s.points[c]);
      for (let r = 1; r <= rows; r++) poly.push(s.points[r * stride + cols]);
      for (let c = cols - 1; c >= 0; c--) poly.push(s.points[rows * stride + c]);
      for (let r = rows - 1; r >= 1; r--) poly.push(s.points[r * stride]);
      return poly;
    }
    return s.points;
  }

  function snapPoint(x, y, ignoreId) {
    activeSnapLines = [];
    if (!state.snapEnabled) return { x, y };
    const thresh = 10;
    let sx = x, sy = y;

    for (const s of state.surfaces) {
      if (s.id === ignoreId || !s.visible) continue;
      for (const p of s.points) {
        if (Math.hypot(p.x - x, p.y - y) < thresh) {
          activeSnapLines.push({ x1: p.x, y1: 0, x2: p.x, y2: STAGE_H }, { x1: 0, y1: p.y, x2: STAGE_W, y2: p.y });
          return { x: p.x, y: p.y };
        }
        if (Math.abs(p.x - x) < 6.5) { sx = p.x; activeSnapLines.push({ x1: p.x, y1: 0, x2: p.x, y2: STAGE_H }); }
        if (Math.abs(p.y - y) < 6.5) { sy = p.y; activeSnapLines.push({ x1: 0, y1: p.y, x2: STAGE_W, y2: p.y }); }
      }
    }
    for (const gx of [0, STAGE_W / 2, STAGE_W]) {
      if (Math.abs(gx - sx) < thresh) { sx = gx; activeSnapLines.push({ x1: gx, y1: 0, x2: gx, y2: STAGE_H }); }
    }
    for (const gy of [0, STAGE_H / 2, STAGE_H]) {
      if (Math.abs(gy - sy) < thresh) { sy = gy; activeSnapLines.push({ x1: 0, y1: gy, x2: STAGE_W, y2: gy }); }
    }
    return { x: Math.round(sx), y: Math.round(sy) };
  }

  uiCanvas.addEventListener('pointerdown', (e) => {
    if (state.presentMode) return;
    const { x, y } = getStageCoords(e);
    uiCanvas.setPointerCapture(e.pointerId);

    const cur = state.surfaces.find((s) => s.id === state.selectedId);
    if (cur) {
      const ptIdx = findHitPoint(x, y, cur);
      if (ptIdx !== -1) {
        state.selectedPointIdx = ptIdx;
        dragMode = 'point';
        dragStart = { x, y };
        dragOrigPoints = cur.points.map((p) => ({ ...p }));
        updateStatusBar(x, y);
        return;
      }
    }

    for (let i = state.surfaces.length - 1; i >= 0; i--) {
      const s = state.surfaces[i];
      if (!s.visible) continue;
      if (pointInPolygon(x, y, getSurfaceOuterPoly(s))) {
        state.selectedId = s.id;
        state.selectedPointIdx = -1;
        if (!s.locked) {
          dragMode = 'surface';
          dragStart = { x, y };
          dragOrigPoints = s.points.map((p) => ({ ...p }));
        }
        syncAllUI();
        return;
      }
    }
    state.selectedPointIdx = -1;
    syncAllUI();
  });

  uiCanvas.addEventListener('pointermove', (e) => {
    const { x, y } = getStageCoords(e);
    updateStatusBar(x, y);
    if (!dragMode) return;
    const cur = state.surfaces.find((s) => s.id === state.selectedId);
    if (!cur || cur.locked) return;

    if (dragMode === 'point' && state.selectedPointIdx >= 0) {
      const snapped = snapPoint(x, y, cur.id);
      cur.points[state.selectedPointIdx].x = snapped.x;
      cur.points[state.selectedPointIdx].y = snapped.y;
    } else if (dragMode === 'surface') {
      const dx = x - dragStart.x, dy = y - dragStart.y;
      cur.points.forEach((p, idx) => {
        p.x = Math.round(dragOrigPoints[idx].x + dx);
        p.y = Math.round(dragOrigPoints[idx].y + dy);
      });
    }
  });

  uiCanvas.addEventListener('pointerup', () => {
    if (dragMode) {
      dragMode = null;
      activeSnapLines = [];
      pushHistory();
    }
  });

  uiCanvas.addEventListener('dblclick', (e) => {
    const cur = state.surfaces.find((s) => s.id === state.selectedId);
    if (!cur || cur.type !== 'mask' || cur.locked) return;
    const { x, y } = getStageCoords(e);
    let bestIdx = -1, bestDist = 18;
    for (let i = 0; i < cur.points.length; i++) {
      const a = cur.points[i], b = cur.points[(i + 1) % cur.points.length];
      const l2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
      const proj = l2 ? Math.max(0, Math.min(1, ((x - a.x) * (b.x - a.x) + (y - a.y) * (b.y - a.y)) / l2)) : 0;
      const dist = Math.hypot(x - (a.x + proj * (b.x - a.x)), y - (a.y + proj * (b.y - a.y)));
      if (dist < bestDist) { bestDist = dist; bestIdx = i + 1; }
    }
    if (bestIdx !== -1) {
      cur.points.splice(bestIdx, 0, { x: Math.round(x), y: Math.round(y) });
      state.selectedPointIdx = bestIdx;
      pushHistory();
    }
  });

  function updateStatusBar(x, y) {
    document.getElementById('status-coords').textContent = `XY: ${Math.round(x)}, ${Math.round(y)}`;
    const cur = state.surfaces.find((s) => s.id === state.selectedId);
    document.getElementById('status-selection').textContent = cur
      ? `${cur.name} (${cur.type}${cur.type === 'quad' && cur.meshCols > 1 ? ` ${cur.meshCols}x${cur.meshRows}` : ''})`
      : '—';
  }

  // =========================================================================
  // 11. UI PANEL RENDERERS
  // =========================================================================
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function renderLayerList() {
    const el = document.getElementById('layer-list');
    document.getElementById('surface-count').textContent = state.surfaces.length;
    el.innerHTML = '';

    for (let i = state.surfaces.length - 1; i >= 0; i--) {
      const s = state.surfaces[i];
      const row = document.createElement('div');
      row.className = `layer-row${s.id === state.selectedId ? ' active' : ''}`;
      row.innerHTML = `
        <span class="layer-badge mono${s.type === 'mask' ? ' mask' : ''}">${s.type.slice(0, 4)}</span>
        <span class="layer-name">${escapeHtml(s.name)}</span>
        <div class="layer-acts">
          <button data-act="up" title="Up">↑</button>
          <button data-act="down" title="Down">↓</button>
          <button data-act="lock" title="Lock" style="opacity:${s.locked ? 1 : 0.45}">${s.locked ? '🔒' : '🔓'}</button>
          <button data-act="vis" title="Visible" style="opacity:${s.visible ? 1 : 0.35}">${s.visible ? '👁' : '✕'}</button>
        </div>
      `;
      row.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (btn) {
          e.stopPropagation();
          const act = btn.dataset.act;
          if (act === 'vis') { s.visible = !s.visible; pushHistory(); syncAllUI(); }
          else if (act === 'lock') { s.locked = !s.locked; pushHistory(); syncAllUI(); }
          else if (act === 'up' && i < state.surfaces.length - 1) {
            [state.surfaces[i], state.surfaces[i + 1]] = [state.surfaces[i + 1], state.surfaces[i]];
            pushHistory(); syncAllUI();
          } else if (act === 'down' && i > 0) {
            [state.surfaces[i], state.surfaces[i - 1]] = [state.surfaces[i - 1], state.surfaces[i]];
            pushHistory(); syncAllUI();
          }
          return;
        }
        state.selectedId = s.id;
        state.selectedPointIdx = -1;
        syncAllUI();
      });
      el.appendChild(row);
    }
  }

  function renderMediaList() {
    const el = document.getElementById('media-list');
    el.innerHTML = '';
    const cur = state.surfaces.find((s) => s.id === state.selectedId);
    for (const src of mediaSources.values()) {
      const card = document.createElement('button');
      card.className = `media-card${cur && cur.sourceId === src.id ? ' active' : ''}`;
      card.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
          <span class="media-dot" style="background:${src.accent || '#1D5BFF'}"></span>
          <span class="mono" style="font-size:9.5px;opacity:0.7;text-transform:uppercase;">${src.type.slice(0, 3)}</span>
        </div>
        <span style="font-weight:700;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%;">${escapeHtml(src.name)}</span>
      `;
      card.addEventListener('click', () => {
        if (!cur || cur.type === 'mask') return;
        cur.sourceId = src.id;
        pushHistory();
        syncAllUI();
      });
      el.appendChild(card);
    }
  }

  function renderCueList() {
    const el = document.getElementById('cue-list');
    el.innerHTML = '';
    state.cues.forEach((cue, idx) => {
      const pill = document.createElement('div');
      pill.className = `cue-pill${cue.id === state.activeCueId ? ' active' : ''}`;
      pill.innerHTML = `<span class="mono">${idx + 1}</span><span>${escapeHtml(cue.name)}</span><button data-del="1">✕</button>`;
      pill.addEventListener('click', (e) => {
        if (e.target.dataset.del) {
          state.cues = state.cues.filter((c) => c.id !== cue.id);
          renderCueList();
          return;
        }
        recallCue(cue.id);
      });
      el.appendChild(pill);
    });
  }

  function sliderRow(id, label, val, min, max, unit) {
    return `
      <div class="slider-row">
        <span class="s-lbl">${escapeHtml(label)}</span>
        <input id="${id}" type="range" min="${min}" max="${max}" value="${val}" />
        <span id="${id}-val" class="s-val mono">${val}${unit}</span>
      </div>
    `;
  }

  function bindSlider(id, fn, unit) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      fn(v);
      const valEl = document.getElementById(id + '-val');
      if (valEl) valEl.textContent = v + unit;
    });
    el.addEventListener('change', () => pushHistory());
  }

  function renderInspector() {
    const body = document.getElementById('inspector-body');
    const actions = document.getElementById('inspector-actions');
    const s = state.surfaces.find((surf) => surf.id === state.selectedId);

    if (!s) {
      actions.style.display = 'none';
      body.innerHTML = `<div style="color:var(--muted);padding:24px 8px;text-align:center;line-height:1.5;">${escapeHtml(t('noSelection'))}</div>`;
      return;
    }

    actions.style.display = 'flex';
    const isMask = s.type === 'mask';
    const isQuad = s.type === 'quad';

    body.innerHTML = `
      <div class="insp-block">
        <span class="insp-label">${escapeHtml(t('surfaceName'))}</span>
        <input id="inp-name" type="text" class="insp-input" value="${escapeHtml(s.name)}" style="margin-bottom:8px;" />
        <div class="grid-2">
          <div>
            <span class="insp-label">${escapeHtml(t('blendMode'))}</span>
            <select id="inp-blend" class="insp-select">
              <option value="normal" ${s.blendMode === 'normal' ? 'selected' : ''}>${escapeHtml(t('blendNormal'))}</option>
              <option value="additive" ${s.blendMode === 'additive' ? 'selected' : ''}>${escapeHtml(t('blendAdditive'))}</option>
              <option value="multiply" ${s.blendMode === 'multiply' ? 'selected' : ''}>${escapeHtml(t('blendMultiply'))}</option>
            </select>
          </div>
          <div>
            <span class="insp-label">${escapeHtml(t('opacity'))} (${Math.round(s.opacity * 100)}%)</span>
            <input id="inp-opacity" type="range" min="0" max="100" value="${Math.round(s.opacity * 100)}" style="width:100%;margin-top:8px;" />
          </div>
        </div>
      </div>

      ${isQuad ? `
      <div class="insp-block">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span class="insp-label" style="margin:0;">${escapeHtml(t('warpMesh'))}</span>
          <span class="mono" style="font-size:10.5px;color:var(--muted);">${s.meshCols === 1 ? escapeHtml(t('perspective')) : `${s.meshCols}×${s.meshRows}`}</span>
        </div>
        <div class="grid-4">
          ${[1, 2, 3, 4].map((n) => `<button data-mesh="${n}" class="vm-btn vm-btn-sm${s.meshCols === n ? ' active' : ''}" style="justify-content:center;">${n}×${n}</button>`).join('')}
        </div>
      </div>` : ''}

      ${!isMask ? `
      <div class="insp-block">
        <span class="insp-label">${escapeHtml(t('edgeFeather'))}</span>
        ${s.type === 'circle'
          ? sliderRow('inp-f-top', t('softEdge'), Math.round(s.feather.top * 100), 0, 45, '%')
          : sliderRow('inp-f-top', t('top'), Math.round(s.feather.top * 100), 0, 45, '%') +
            sliderRow('inp-f-right', t('right'), Math.round(s.feather.right * 100), 0, 45, '%') +
            sliderRow('inp-f-bottom', t('bottom'), Math.round(s.feather.bottom * 100), 0, 45, '%') +
            sliderRow('inp-f-left', t('left'), Math.round(s.feather.left * 100), 0, 45, '%')}
      </div>

      <div class="insp-block">
        <span class="insp-label">${escapeHtml(t('uvTransform'))}</span>
        <div class="grid-3" style="margin-bottom:8px;">
          <button id="btn-rot-uv" class="vm-btn vm-btn-sm" style="justify-content:center;">${escapeHtml(t('rot'))} ${s.uvRot}°</button>
          <button id="btn-flip-x" class="vm-btn vm-btn-sm${s.flipX ? ' active' : ''}" style="justify-content:center;">${escapeHtml(t('flipH'))}</button>
          <button id="btn-flip-y" class="vm-btn vm-btn-sm${s.flipY ? ' active' : ''}" style="justify-content:center;">${escapeHtml(t('flipV'))}</button>
        </div>
        ${sliderRow('inp-uv-x', t('cropX'), Math.round(s.uvCrop.x * 100), 0, 90, '%')}
        ${sliderRow('inp-uv-y', t('cropY'), Math.round(s.uvCrop.y * 100), 0, 90, '%')}
        ${sliderRow('inp-uv-w', t('scaleW'), Math.round(s.uvCrop.w * 100), 10, 100, '%')}
        ${sliderRow('inp-uv-h', t('scaleH'), Math.round(s.uvCrop.h * 100), 10, 100, '%')}
      </div>

      <div class="insp-block">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span class="insp-label" style="margin:0;">${escapeHtml(t('colorFx'))}</span>
          <input id="inp-tint" type="color" value="${s.tint}" style="width:28px;height:20px;border:1.5px solid var(--ink);border-radius:4px;cursor:pointer;padding:0;" />
        </div>
        ${sliderRow('inp-bright', t('bright'), Math.round(s.brightness * 100), 0, 200, '%')}
        ${sliderRow('inp-contrast', t('contrast'), Math.round(s.contrast * 100), 20, 200, '%')}
        ${sliderRow('inp-hue', t('hue'), Math.round(s.hue), -180, 180, '°')}
      </div>
      ` : `
      <div class="insp-block" style="color:var(--muted);line-height:1.5;">
        <strong>Mask (${s.points.length} pts)</strong><br />
        ${escapeHtml(t('maskHint'))}
      </div>`}
    `;

    document.getElementById('inp-name').addEventListener('input', (e) => { s.name = e.target.value; renderLayerList(); });
    document.getElementById('inp-blend').addEventListener('change', (e) => { s.blendMode = e.target.value; pushHistory(); });
    document.getElementById('inp-opacity').addEventListener('input', (e) => {
      s.opacity = Number(e.target.value) / 100;
      e.target.previousElementSibling.textContent = `${t('opacity')} (${e.target.value}%)`;
    });

    if (isQuad) {
      body.querySelectorAll('[data-mesh]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const n = Number(btn.dataset.mesh);
          if (n === s.meshCols) return;
          const cols = s.meshCols, rows = s.meshRows, stride = cols + 1;
          const corners = [s.points[0], s.points[cols], s.points[rows * stride + cols], s.points[rows * stride]];
          s.meshCols = n;
          s.meshRows = n;
          s.points = buildMeshGridPoints(corners, n, n);
          state.selectedPointIdx = -1;
          pushHistory();
          syncAllUI();
        });
      });
    }

    if (!isMask) {
      bindSlider('inp-f-top', (v) => { s.feather.top = v / 100; }, '%');
      bindSlider('inp-f-right', (v) => { s.feather.right = v / 100; }, '%');
      bindSlider('inp-f-bottom', (v) => { s.feather.bottom = v / 100; }, '%');
      bindSlider('inp-f-left', (v) => { s.feather.left = v / 100; }, '%');
      bindSlider('inp-uv-x', (v) => { s.uvCrop.x = v / 100; }, '%');
      bindSlider('inp-uv-y', (v) => { s.uvCrop.y = v / 100; }, '%');
      bindSlider('inp-uv-w', (v) => { s.uvCrop.w = v / 100; }, '%');
      bindSlider('inp-uv-h', (v) => { s.uvCrop.h = v / 100; }, '%');
      bindSlider('inp-bright', (v) => { s.brightness = v / 100; }, '%');
      bindSlider('inp-contrast', (v) => { s.contrast = v / 100; }, '%');
      bindSlider('inp-hue', (v) => { s.hue = v; }, '°');
      document.getElementById('inp-tint').addEventListener('input', (e) => { s.tint = e.target.value; });
      document.getElementById('btn-rot-uv').addEventListener('click', () => { s.uvRot = (s.uvRot + 90) % 360; pushHistory(); renderInspector(); });
      document.getElementById('btn-flip-x').addEventListener('click', () => { s.flipX = !s.flipX; pushHistory(); renderInspector(); });
      document.getElementById('btn-flip-y').addEventListener('click', () => { s.flipY = !s.flipY; pushHistory(); renderInspector(); });
    }
  }

  function syncAllUI() {
    renderLayerList();
    renderMediaList();
    renderCueList();
    renderInspector();
    renderReferenceGuide();
    updateUndoButtons();
    document.getElementById('btn-snap').classList.toggle('active', state.snapEnabled);
    document.getElementById('btn-test-grid').classList.toggle('active', state.testGridGlobal);
    document.getElementById('btn-ref-guide').classList.toggle('active', state.showRefGuide);
    updateCloudStatusBadge();
    updateStatusBar(0, 0);
  }

  // =========================================================================
  // 12. TOOLBAR, MEDIA UPLOAD (LOCAL + R2), SHORTCUTS & LOOP
  // =========================================================================
  function addSurface(type) {
    const s = createSurface(type);
    state.surfaces.push(s);
    state.selectedId = s.id;
    state.selectedPointIdx = -1;
    pushHistory();
    syncAllUI();
  }

  document.getElementById('btn-add-quad').addEventListener('click', () => addSurface('quad'));
  document.getElementById('btn-add-tri').addEventListener('click', () => addSurface('triangle'));
  document.getElementById('btn-add-circle').addEventListener('click', () => addSurface('circle'));
  document.getElementById('btn-add-mask').addEventListener('click', () => addSurface('mask'));

  document.getElementById('btn-undo').addEventListener('click', undo);
  document.getElementById('btn-redo').addEventListener('click', redo);

  document.getElementById('project-name-input').addEventListener('input', (e) => {
    state.projectName = e.target.value.trim() || 'Untitled Mapping';
  });

  function togglePlay() {
    state.playing = !state.playing;
    document.getElementById('play-icon').textContent = state.playing ? '❚❚' : '▶';
    document.getElementById('play-label').textContent = state.playing ? t('playing') : t('paused');
    for (const src of mediaSources.values()) {
      if (src.type === 'video' && src.el) {
        if (state.playing) src.el.play().catch(() => {});
        else src.el.pause();
      }
    }
  }
  document.getElementById('btn-play').addEventListener('click', togglePlay);

  document.getElementById('btn-snap').addEventListener('click', () => {
    state.snapEnabled = !state.snapEnabled;
    document.getElementById('btn-snap').classList.toggle('active', state.snapEnabled);
  });
  document.getElementById('btn-test-grid').addEventListener('click', () => {
    state.testGridGlobal = !state.testGridGlobal;
    document.getElementById('btn-test-grid').classList.toggle('active', state.testGridGlobal);
  });
  document.getElementById('btn-ref-guide').addEventListener('click', () => {
    state.showRefGuide = !state.showRefGuide;
    document.getElementById('btn-ref-guide').classList.toggle('active', state.showRefGuide);
    renderReferenceGuide();
  });

  document.getElementById('ref-opacity').addEventListener('input', (e) => {
    state.refOpacity = Number(e.target.value) / 100;
    document.getElementById('ref-opacity-val').textContent = e.target.value + '%';
    renderReferenceGuide();
  });

  document.getElementById('btn-upload-ref').addEventListener('click', () => document.getElementById('input-ref-photo').click());
  document.getElementById('input-ref-photo').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      state.refImage = img;
      state.showRefGuide = true;
      document.getElementById('btn-ref-guide').classList.add('active');
      renderReferenceGuide();
    };
    img.src = URL.createObjectURL(file);
    e.target.value = '';
  });

  document.getElementById('btn-upload-media').addEventListener('click', () => document.getElementById('input-media').click());
  document.getElementById('input-media').addEventListener('change', async (e) => {
    for (const file of e.target.files) {
      let url = URL.createObjectURL(file);
      // Optional R2 upload when signed in on Cloudflare Worker
      if (state.user) {
        try {
          const fd = new FormData();
          fd.append('file', file);
          fd.append('ownerId', state.user.uid);
          const resp = await fetch('/api/mapping-media', { method: 'POST', body: fd });
          if (resp.ok) {
            const data = await resp.json();
            if (data.ok && data.url) {
              url = data.url;
              showToast(t('toastUploadedR2'));
            }
          }
        } catch (_err) {
          // Graceful fallback to local object URL
        }
      }
      const id = 'user-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
      if (file.type.startsWith('video/')) {
        const video = document.createElement('video');
        video.crossOrigin = 'anonymous';
        video.src = url;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.play().catch(() => {});
        mediaSources.set(id, { id, name: file.name, type: 'video', accent: '#a855f7', el: video });
      } else if (file.type.startsWith('image/')) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = url;
        mediaSources.set(id, { id, name: file.name, type: 'image', accent: '#06b6d4', el: img, _uploaded: false });
      }
      const cur = state.surfaces.find((s) => s.id === state.selectedId);
      if (cur && cur.type !== 'mask') cur.sourceId = id;
    }
    syncAllUI();
    e.target.value = '';
  });

  document.getElementById('btn-add-webcam').addEventListener('click', async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      showToast('Webcam unavailable in this browser');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      const video = document.createElement('video');
      video.srcObject = stream;
      video.muted = true;
      video.playsInline = true;
      await video.play();
      const id = 'cam-' + Date.now();
      mediaSources.set(id, { id, name: 'Live Camera', type: 'webcam', accent: '#FF3B1D', el: video });
      const cur = state.surfaces.find((s) => s.id === state.selectedId);
      if (cur && cur.type !== 'mask') cur.sourceId = id;
      syncAllUI();
    } catch (_err) {
      showToast('Camera permission denied');
    }
  });

  function duplicateSelected() {
    const cur = state.surfaces.find((s) => s.id === state.selectedId);
    if (!cur) return;
    const copy = JSON.parse(JSON.stringify(cur));
    copy.id = 'surf-' + (nextSurfaceId++);
    copy.name = cur.name + ' Copy';
    copy.points.forEach((p) => { p.x += 24; p.y += 24; });
    state.surfaces.push(copy);
    state.selectedId = copy.id;
    pushHistory();
    syncAllUI();
  }
  function deleteSelected() {
    if (!state.selectedId) return;
    state.surfaces = state.surfaces.filter((s) => s.id !== state.selectedId);
    ensureValidSelection();
    pushHistory();
    syncAllUI();
  }

  document.getElementById('btn-dup-surface').addEventListener('click', duplicateSelected);
  document.getElementById('btn-del-surface').addEventListener('click', deleteSelected);
  document.getElementById('btn-reset-warp').addEventListener('click', () => {
    const cur = state.surfaces.find((s) => s.id === state.selectedId);
    if (!cur) return;
    cur.points = createSurface(cur.type).points;
    cur.meshCols = 1;
    cur.meshRows = 1;
    pushHistory();
    syncAllUI();
  });

  document.getElementById('btn-save-cue').addEventListener('click', () => saveCue());

  // Local JSON Export/Import
  document.getElementById('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([serializeProject()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${state.projectName.replace(/[^a-z0-9_-]/gi, '_').toLowerCase() || 'arwisdom-mapping'}.json`;
    a.click();
  });
  document.getElementById('btn-import-json').addEventListener('click', () => document.getElementById('input-json').click());
  document.getElementById('input-json').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        hydrateProject(reader.result);
        showToast('Loaded JSON project');
      } catch (_err) {
        showToast('Invalid JSON file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Cloud & Auth buttons
  document.getElementById('btn-cloud-open').addEventListener('click', openCloudModal);
  document.getElementById('btn-cloud-save').addEventListener('click', saveToCloud);
  document.getElementById('btn-cloud-close').addEventListener('click', closeCloudModal);
  document.getElementById('cloud-modal-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'cloud-modal-backdrop') closeCloudModal();
  });
  document.getElementById('btn-auth').addEventListener('click', () => {
    if (state.user) openCloudModal();
    else triggerGoogleSignIn();
  });

  // Language Switcher
  document.querySelectorAll('#vm-lang-switcher button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (!VM_I18N[lang]) return;
      state.lang = lang;
      localStorage.setItem('arwisdom_lang', lang);
      applyI18n();
    });
  });

  // Present / Output Mode
  function setPresentMode(on) {
    state.presentMode = on;
    document.body.classList.toggle('present-mode', on);
    renderReferenceGuide();
    if (on && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!on && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }
  document.getElementById('btn-present').addEventListener('click', () => setPresentMode(true));
  document.getElementById('present-exit-hint').addEventListener('click', () => setPresentMode(false));
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && state.presentMode) setPresentMode(false);
  });

  // Mobile Tabs
  document.querySelectorAll('.mobile-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.pane;
      document.querySelectorAll('.mobile-tab').forEach((tBtn) => tBtn.classList.toggle('active', tBtn === tab));
      document.getElementById('pane-left').classList.toggle('mobile-show', target === 'left');
      document.getElementById('pane-right').classList.toggle('mobile-show', target === 'right');
      document.getElementById('stage-wrapper').classList.toggle('mobile-hide', target !== 'stage');
    });
  });

  // Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.key === 'Escape') {
      if (state.presentMode) setPresentMode(false);
      else closeCloudModal();
      return;
    }
    if (e.key === ' ') { e.preventDefault(); togglePlay(); return; }
    if (e.key.toLowerCase() === 'f') { setPresentMode(!state.presentMode); return; }
    if (e.key.toLowerCase() === 't') {
      state.testGridGlobal = !state.testGridGlobal;
      document.getElementById('btn-test-grid').classList.toggle('active', state.testGridGlobal);
      return;
    }
    if (e.key.toLowerCase() === 's' && !e.ctrlKey && !e.metaKey) {
      state.snapEnabled = !state.snapEnabled;
      document.getElementById('btn-snap').classList.toggle('active', state.snapEnabled);
      return;
    }
    if (e.key.toLowerCase() === 'g') {
      state.showRefGuide = !state.showRefGuide;
      document.getElementById('btn-ref-guide').classList.toggle('active', state.showRefGuide);
      renderReferenceGuide();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) redo(); else undo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
      e.preventDefault();
      duplicateSelected();
      return;
    }

    const cur = state.surfaces.find((s) => s.id === state.selectedId);
    if (!cur || cur.locked) return;
    if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault();
      if (cur.type === 'mask' && state.selectedPointIdx >= 0 && cur.points.length > 3) {
        cur.points.splice(state.selectedPointIdx, 1);
        state.selectedPointIdx = -1;
        pushHistory();
      } else {
        deleteSelected();
      }
      return;
    }
    const step = e.shiftKey ? 10 : 1;
    let dx = 0, dy = 0;
    if (e.key === 'ArrowLeft') dx = -step;
    else if (e.key === 'ArrowRight') dx = step;
    else if (e.key === 'ArrowUp') dy = -step;
    else if (e.key === 'ArrowDown') dy = step;
    if (dx || dy) {
      e.preventDefault();
      if (state.selectedPointIdx >= 0) {
        cur.points[state.selectedPointIdx].x += dx;
        cur.points[state.selectedPointIdx].y += dy;
      } else {
        cur.points.forEach((p) => { p.x += dx; p.y += dy; });
      }
    }
  });

  // Main Animation Loop
  let lastTs = performance.now();
  let fpsFrames = 0, fpsAccum = 0;

  function tick(ts) {
    const dt = Math.min(0.1, (ts - lastTs) / 1000);
    lastTs = ts;
    fpsFrames++;
    fpsAccum += dt;
    if (fpsAccum >= 0.5) {
      document.getElementById('status-fps').textContent = Math.round(fpsFrames / fpsAccum) + ' FPS';
      fpsFrames = 0;
      fpsAccum = 0;
    }
    if (state.playing) state.time += dt;

    const needed = new Set();
    for (const s of state.surfaces) {
      if (!s.visible || s.type === 'mask') continue;
      needed.add(state.testGridGlobal ? 'gen-grid' : s.sourceId);
    }
    for (const id of needed) {
      const src = mediaSources.get(id);
      if (src && src.type === 'generator') {
        src.render(src.ctx, src.canvas.width, src.canvas.height, state.time);
      }
    }

    uploadSourceTextures();
    renderWebGL();
    renderUIOverlay();
    requestAnimationFrame(tick);
  }

  // Boot
  registerProceduralSources();
  loadDefaultScene();
  applyI18n();
  syncAllUI();
  initFirebaseSync();
  requestAnimationFrame(tick);
})();
