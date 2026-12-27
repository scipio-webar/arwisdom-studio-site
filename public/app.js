const I18N = {
  en: {
    pageTitle: 'ARWISDOM Studio Premium — WebAR Platform | madmadman.com',
    ticker: [
      'ARWISDOM STUDIO PREMIUM · MADMADMAN.COM',
      'ZERO-APP WEBAR FOR IOS & ANDROID BROWSERS',
      'EDUCATION · PRODUCT LAUNCH · AR PUBLISHING · AR TOYS · MARKETING',
      'WHITE-LABEL CUSTOM DOMAINS & REAL-TIME ANALYTICS'
    ],
    nav: { features: 'WebAR Features', apps: 'Applications', workflow: 'How It Works', plans: 'Studio Premium', bag: 'Studio Bag' },
    hero: {
      eyebrow: 'ARWISDOM STUDIO PREMIUM · WEBAR PLATFORM',
      title: 'TURN ANY SCAN INTO A LIVING 3D WORLD.',
      copy: 'Build, publish, and measure browser-based Augmented Reality without forcing users to download an app. Purpose-built for education, product launches, interactive AR publishing, AR toys, and viral marketing.',
      cta1: 'Explore All Features →',
      cta2: 'See Use Cases',
      cardTag: 'ARWISDOM WEBAR LIVE',
      subTitle: 'Holographic Product Launch & Retail Packaging',
      subDesc: 'Scan any box, poster, or book to trigger 1:1 3D models and instant purchase links.',
      stats: [
        { val: '0 Apps', label: 'Instant browser launch' },
        { val: '3.5B+', label: 'iOS & Android devices' },
        { val: '4.8x', label: 'Avg. dwell-time lift' }
      ]
    },
    feat: {
      eyebrow: 'COMPLETE PLATFORM CAPABILITIES',
      title: 'Everything Inside ARWISDOM Studio Premium',
      sub: 'From no-code drag-and-drop scene authoring to enterprise tracking, custom domains, and live analytics—all running straight in the mobile web browser.',
      cats: { All: 'All', Tracking: 'Tracking', Studio: 'Studio', Publishing: 'Publishing' },
      items: [
        { title: 'Zero-App Instant Launch', cat: 'Publishing', tag: 'CORE', color: '#FF3B1D', desc: 'Opens directly in iOS Safari and Android Chrome via QR code, NFC tag, or short URL—zero app store friction.' },
        { title: 'Image & Multi-Target Tracking', cat: 'Tracking', tag: 'UP TO 100', color: '#1D5BFF', desc: 'Recognize posters, book pages, trading cards, and packaging simultaneously with rock-solid planar lock.' },
        { title: 'World & Surface SLAM', cat: 'Tracking', tag: '6DOF', color: '#1D5BFF', desc: 'Anchor true-to-scale 3D products, furniture, and animated characters onto tables, floors, and outdoor spaces.' },
        { title: 'Face & Hand Gesture AR', cat: 'Tracking', tag: 'INTERACTIVE', color: '#1D5BFF', desc: 'Browser-native face mesh try-ons (eyewear, masks, beauty) plus touchless hand-gesture triggers.' },
        { title: 'Geo-Location & Outdoor AR', cat: 'Tracking', tag: 'GPS', color: '#1D5BFF', desc: 'Pin AR installations, city treasure hunts, and campus tours to exact latitude/longitude coordinates.' },
        { title: 'No-Code Visual & Logic Editor', cat: 'Studio', tag: 'NO-CODE', color: '#D9F93B', desc: 'Drag-and-drop 3D scenes, timeline animations, branching quizzes, and tap actions without writing code.' },
        { title: 'GLB / USDZ & Alpha Video', cat: 'Studio', tag: 'MEDIA', color: '#D9F93B', desc: 'Full PBR lighting, skeletal animations, spatial audio, and transparent chroma/alpha-channel hologram videos.' },
        { title: '3D Product Configurator', cat: 'Studio', tag: 'COMMERCE', color: '#D9F93B', desc: 'Let customers swap colors, textures, and parts in real time inside AR before tapping Buy Now.' },
        { title: 'AI 3D & Texture Generator', cat: 'Studio', tag: 'AI TOOLS', color: '#D9F93B', desc: 'Generate lightweight, mobile-optimized 3D props and playful textures directly inside ARWISDOM Studio.' },
        { title: 'White-Label Custom Domain', cat: 'Publishing', tag: 'PREMIUM', color: '#FF3B1D', desc: 'Host experiences on your own brand domain (e.g., madmadman.com) with custom loaders and zero watermarks.' },
        { title: '2-Click Website & Store Embed', cat: 'Publishing', tag: 'SDK / EMBED', color: '#FF3B1D', desc: 'Embed interactive 3D & WebAR viewers on Shopify, WooCommerce, Webflow, or custom landing pages.' },
        { title: 'Real-Time Analytics & CRM', cat: 'Publishing', tag: 'INSIGHTS', color: '#FF3B1D', desc: 'Track scans, dwell time, CTA clicks, device mix, and funnel conversions with GA4 & webhook integrations.' }
      ]
    },
    apps: {
      eyebrow: 'WHAT WEBAR IS GREAT FOR',
      title: 'Built for High-Impact Real-World Applications',
      sub: 'Select any industry below to see why ARWISDOM WebAR outperforms static media and native apps—plus concrete campaign ideas you can launch in days.',
      impactLabel: 'Typical Impact',
      useCasesHeading: 'High-Impact WebAR Use Cases',
      ctaLink: 'Build this with Studio Premium →',
      items: [
        { id: 'education', name: 'Education & STEM', accent: '#1D5BFF', headline: 'Turn flat textbooks into hands-on 3D laboratories.', summary: 'Students learn faster when complex concepts jump off the page. ARWISDOM WebAR works on school tablets and personal phones with zero IT installation.', stat: '+78% Retention', tech: ['Image Tracking', '3D Cutaways', 'Interactive Quizzes', 'Voiceover Audio'], ideas: ['Interactive 3D anatomy, molecules, and solar system models triggered from textbook diagrams', 'AR language flashcards that pronounce words and animate characters when scanned', 'Historical monument reconstructions and self-guided campus or museum AR tours'] },
        { id: 'launch', name: 'Product Launches', accent: '#FF3B1D', headline: 'Let press and buyers unbox your product before launch day.', summary: 'Replace static teasers with life-size 3D product reveals that journalists, influencers, and shoppers can inspect on their own desk or living room floor.', stat: '3.2x Purchase Intent', tech: ['World SLAM', '3D Configurator', '1-Click Buy CTA', 'Custom Domain'], ideas: ['VIP press-kit mailers with a QR code that summons a 360° animated product hologram', 'Interactive colorway & feature switchers embedded directly on launch landing pages', 'True-to-scale "View in Your Space" previews for electronics, sneakers, and furniture'] },
        { id: 'publishing', name: 'Interactive AR Publishing', accent: '#141413', headline: 'Print that talks, moves, and updates after it leaves the press.', summary: 'Bridge physical print and digital storytelling. Publishers can attach animated scenes, author commentary, and live links to every page—and update them remotely anytime.', stat: '5.4 min Dwell Time', tech: ['Multi-Page Tracking', 'Alpha Video', 'Spatial Audio', 'Live Cloud Updates'], ideas: ['Children’s storybooks where characters leap out in 3D with interactive read-along narration', 'Magazines, art zines, and exhibition catalogs with behind-the-scenes studio video overlays', 'Limited-edition vinyl sleeves, posters, and greeting cards that unlock hidden performances'] },
        { id: 'toys', name: 'AR Toys & Collectibles', accent: '#FF3B1D', headline: 'Phygital play that keeps kids and collectors coming back.', summary: 'Give physical toys, board games, and blind-box collectibles a digital superpower. Every scan unlocks animated personalities, mini-games, and collectible progression.', stat: '92% Repeat Play', tech: ['Object / Card Tracking', 'Mini-Game Logic', '3D Animations', 'Reward Unlocks'], ideas: ['Collectible vinyl toys whose packaging transforms into an interactive 3D playset', 'Trading cards that summon animated 3D creatures and tap-to-battle effects in the browser', 'Board games with dynamic AR dice rolls, soundscapes, and animated storyline events'] },
        { id: 'marketing', name: 'Marketing & Retail', accent: '#1D5BFF', headline: 'Stop the scroll—and turn every package into a media channel.', summary: 'Because WebAR lives on a simple URL or QR code, you can launch it from social ads, OOH billboards, retail displays, and product boxes to capture high-intent leads.', stat: '4.6x Share Rate', tech: ['QR / OOH Triggers', 'Face Filters', 'Lead Capture', 'GA4 Analytics'], ideas: ['AR product packaging with instant-win scratch games, recipes, and loyalty coupons', 'Branded browser face filters & virtual try-ons that work without Snapchat or TikTok', 'Interactive retail shelf talkers and pop-up store photo ops with built-in share cards'] },
        { id: 'events', name: 'Events & Tourism', accent: '#141413', headline: 'Transform venues, cities, and galleries into living playgrounds.', summary: 'Guide visitors across festivals, trade shows, zoos, and heritage sites with zero-download geo-AR trails, interactive booths, and memorable social photo moments.', stat: '3x Booth Traffic', tech: ['Geo-AR', 'QR Trails', 'Multi-Language', 'Live Metrics'], ideas: ['Trade-show booths with giant floating 3D demos that cut hardware shipping costs', 'City-wide or zoo QR scavenger hunts with animated guides and digital passport stamps', 'Art galleries where wall plaques unlock curator walkthroughs and kinetic 3D layers'] }
      ]
    },
    workflow: {
      eyebrow: 'FROM IDEA TO LIVE QR IN MINUTES',
      title: 'How ARWISDOM Studio Works',
      steps: [
        { num: '01', bg: '#D9F93B', fg: '#141413', title: 'Design in No-Code Studio', desc: 'Upload GLB/USDZ 3D models, transparent alpha videos, audio, and UI buttons—or generate 3D assets with built-in AI.' },
        { num: '02', bg: '#FF3B1D', fg: '#FAF7F0', title: 'Publish to URL, QR & Embed', desc: 'Deploy instantly to your custom domain (madmadman.com), print a dynamic QR code, or embed on your store.' },
        { num: '03', bg: '#1D5BFF', fg: '#FAF7F0', title: 'Measure & Update Live', desc: 'Monitor real-time scans, dwell time, and CTA clicks. Update campaigns anytime without reprinting QR codes.' }
      ]
    },
    plans: {
      eyebrow: 'STUDIO PREMIUM & TURNKEY PACKS',
      title: 'Launch With ARWISDOM Studio',
      monthly: 'Monthly',
      annual: 'Annual -20%',
      perMo: '/mo',
      oneTime: 'one-time',
      addBtn: (n) => `Add ${n} to Bag`,
      items: [
        { id: 'creator-pro', name: 'Creator Pro', badge: 'SOLO & EDUCATORS', monthly: 49, annual: 39, oneTime: false, highlight: false, desc: 'Ideal for educators, indie publishers, and creators launching interactive WebAR projects fast.', perks: ['No-Code ARWISDOM Visual Studio', 'Image & World Surface Tracking', '25,000 monthly WebAR views', 'Custom splash screen & QR kit', 'Built-in engagement analytics'] },
        { id: 'studio-premium', name: 'Studio Premium', badge: 'MOST POPULAR', monthly: 149, annual: 119, oneTime: false, highlight: true, desc: 'Full-power WebAR platform for brands, agencies, toy makers, and commercial publishing teams.', perks: ['Unlimited projects & 100-target multi-tracking', 'Face AR, Hand Gestures & Geo-Location AR', 'White-label custom domain (madmadman.com)', '3D Configurator + 500 AI 3D credits/mo', 'Priority CDN, GA4/CRM hooks & team seats'] },
        { id: 'turnkey-campaign', name: 'Turnkey AR Production', badge: 'DONE-FOR-YOU', monthly: 2900, annual: 2900, oneTime: true, highlight: false, desc: 'Our ARWISDOM creative engineers design, model, build, and launch your flagship WebAR campaign.', perks: ['Custom 3D modeling & playful character animation', 'Bespoke UX for launch, toy, book, or retail', 'Real-device QA on iOS Safari & Android Chrome', 'Print-ready QR kit & website embed snippet', 'Dedicated launch support & analytics report'] }
      ]
    },
    bag: {
      title: 'Studio Bag',
      emptyTitle: 'Your Studio Bag is empty.',
      emptySub: 'Add a Studio Premium plan or Turnkey AR Production pack to request a demo.',
      totalLabel: 'Estimated Total',
      emailPlaceholder: 'Work email for instant demo access',
      submitBtn: 'Request Studio Access / Demo',
      remove: 'Remove',
      addedToast: (n) => `Added ${n} to Studio Bag`,
      sentToast: (e) => `Demo request sent for ${e}!`
    },
    footer: '© 2026 ARWISDOM Studio. Browser-Native WebAR Platform & Creative Lab.'
  },

  'zh-Hant': {
    pageTitle: 'ARWISDOM Studio Premium — WebAR 擴增實境平台 | madmadman.com',
    ticker: [
      'ARWISDOM STUDIO PREMIUM · MADMADMAN.COM',
      '免下載 APP！支援 iOS 與 Android 瀏覽器即掃即玩 WebAR',
      '教育互動 · 新品發表 · 互動 AR 出版 · AR 玩具 · 行銷零售',
      '支援自訂網域白牌化與即時數據分析'
    ],
    nav: { features: '平台功能', apps: '應用場景', workflow: '運作流程', plans: '尊榮方案', bag: '方案清單' },
    hero: {
      eyebrow: 'ARWISDOM STUDIO PREMIUM · 專業 WEBAR 平台',
      title: '一掃即啟，讓任何畫面躍動成 3D 互動世界。',
      copy: '無需下載應用程式，在手機瀏覽器即可建立、發佈並追蹤擴增實境體驗。專為互動教育、新品發表會、AR 互動出版、潮玩公仔與爆紅行銷活動打造。',
      cta1: '探索全部 WebAR 功能 →',
      cta2: '查看產業應用',
      cardTag: 'ARWISDOM WEBAR 實景體驗',
      subTitle: '全息 3D 新品發表與互動包裝',
      subDesc: '掃描包裝盒、海報或書籍內頁，立即呈現 1:1 3D 模型與導購按鈕。',
      stats: [
        { val: '0 App', label: '瀏覽器秒速啟動' },
        { val: '35億+', label: '支援全球智慧手機' },
        { val: '4.8倍', label: '平均停留時間提升' }
      ]
    },
    feat: {
      eyebrow: '完整平台核心技術',
      title: 'ARWISDOM Studio Premium 全方位功能',
      sub: '從零程式碼視覺化編輯器、多元空間追蹤，到白牌網域發佈與即時成效追蹤，全部直接運行於手機瀏覽器。',
      cats: { All: '全部功能', Tracking: '追蹤引擎', Studio: '創作工具', Publishing: '發佈與分析' },
      items: [
        { title: '免下載 App 即掃即啟', cat: 'Publishing', tag: '核心優勢', color: '#FF3B1D', desc: '透過 QR Code、NFC 或短網址直接於 iOS Safari 與 Android Chrome 開啟，徹底消除下載流失。' },
        { title: '圖像與百圖同步追蹤', cat: 'Tracking', tag: '高達 100 張', color: '#1D5BFF', desc: '穩定辨識海報、書籍內頁、遊戲卡牌與產品包裝，支援多目標即時切換。' },
        { title: '空間平面 SLAM 追蹤', cat: 'Tracking', tag: '6DOF', color: '#1D5BFF', desc: '將 1:1 真實比例的 3D 商品、家具或角色穩固放置於桌面、地板與戶外空間。' },
        { title: '臉部與手勢互動 AR', cat: 'Tracking', tag: '趣味互動', color: '#1D5BFF', desc: '瀏覽器原生臉部虛擬試戴（眼鏡、面具、美妝）與免觸控手勢觸發特效。' },
        { title: 'GPS 地理定位 AR', cat: 'Tracking', tag: '戶外實境', color: '#1D5BFF', desc: '將 AR 裝置藝術、城市尋寶與校園導覽精準錨定於指定經緯度座標。' },
        { title: '零程式碼邏輯編輯器', cat: 'Studio', tag: 'NO-CODE', color: '#D9F93B', desc: '拖拉即可編排 3D 場景、時間軸動畫、互動問答與點擊事件，無需撰寫程式。' },
        { title: '3D 模型與去背透明影片', cat: 'Studio', tag: '多媒體', color: '#D9F93B', desc: '支援 GLB/USDZ 骨骼動畫、PBR 物理光影、空間音效與去背全息人物影片。' },
        { title: '互動 3D 產品客製器', cat: 'Studio', tag: '電商導購', color: '#D9F93B', desc: '讓買家在 AR 空間內即時切換材質、顏色與配件，滿意後直接前往結帳。' },
        { title: '內建 AI 3D 建模助手', cat: 'Studio', tag: 'AI 賦能', color: '#D9F93B', desc: '於工作室內直接生成輕量化、針對手機優化的 3D 道具與創意材質。' },
        { title: '自訂網域白牌化', cat: 'Publishing', tag: '尊榮限定', color: '#FF3B1D', desc: '綁定專屬品牌網域（如 madmadman.com），自訂載入畫面並移除平台浮水印。' },
        { title: '兩鍵嵌入官網與電商', cat: 'Publishing', tag: '快速整合', color: '#FF3B1D', desc: '輕鬆將 3D 與 WebAR 預覽元件嵌入 Shopify、WooCommerce 或品牌形象官網。' },
        { title: '即時數據分析與 CRM', cat: 'Publishing', tag: '成效洞察', color: '#FF3B1D', desc: '即時掌握掃描次數、停留時長、按鈕轉換率，並無縫串接 GA4 與行銷工具。' }
      ]
    },
    apps: {
      eyebrow: 'WEBAR 最適合的應用領域',
      title: '為高轉換、高互動的真實場景而生',
      sub: '點擊下方產業分類，深入了解 ARWISDOM WebAR 如何超越靜態平面與傳統 App，快速落地爆款體驗。',
      impactLabel: '典型成效指標',
      useCasesHeading: '推薦落地應用方案',
      ctaLink: '使用 Studio Premium 打造此方案 →',
      items: [
        { id: 'education', name: '教育與 STEM 學習', accent: '#1D5BFF', headline: '把平面課本變成可親手操作的 3D 實驗室。', summary: '抽象的科學與歷史概念躍然紙上，學生使用學校平板或手機即可參與，無需 IT 逐台安裝軟體。', stat: '學習留存 +78%', tech: ['圖像追蹤', '3D 剖面模型', '互動測驗', '語音導覽'], ideas: ['掃描課本圖解即刻展開 3D 人體解剖、分子結構與太陽系運轉模型', '互動 AR 雙語閃卡：掃描單字即播放真人發音並出現 3D 角色示範', '歷史古蹟復原重建與校園／博物館自助式 AR 探索任務'] },
        { id: 'launch', name: '新品發表與虛擬展間', accent: '#FF3B1D', headline: '在上市前夕，讓媒體與買家搶先「親手開箱」。', summary: '取代平淡的預告圖片，透過 1:1 比例 3D 新品投影，讓記者、KOL 與消費者在自家桌面搶先鑑賞細節。', stat: '購買意願 3.2倍', tech: ['空間 SLAM', '3D 配色客製器', '一鍵預購', '自訂品牌網域'], ideas: ['VIP 媒體邀請函附帶 QR Code，一掃召喚 360° 動態新品全息模型', '發表會官網直接嵌入互動 3D 配色與規格切換器，延長頁面停留', '家電、潮鞋與家具「擺進你家」1:1 實景預覽，大幅降低退貨率'] },
        { id: 'publishing', name: '互動 AR 出版與印刷', accent: '#141413', headline: '會說話、會動、印出後還能隨時更新的紙本媒體。', summary: '完美串聯實體印刷與數位敘事。出版社可為每一頁賦予立體動畫與作者旁白，且可隨時於雲端更新內容。', stat: '平均停留 5.4 分鐘', tech: ['多頁書本追蹤', '去背影音', '空間音效', '雲端即時更新'], ideas: ['兒童立體 AR 繪本：角色躍出紙面並搭配雙語配音與點擊互動', '雜誌、藝術誌與展覽畫冊：掃描內頁觀看幕後花絮與 3D 作品解說', '限量黑膠唱片、海報與賀卡：掃描解鎖隱藏版影音演出與祝福'] },
        { id: 'toys', name: 'AR 玩具與潮流公仔', accent: '#FF3B1D', headline: '虛實整合的潮玩體驗，讓玩家愛不釋手一玩再玩。', summary: '為實體公仔、盒玩與桌遊注入數位生命力！每次掃描都能解鎖專屬角色動作、互動小遊戲與數位收藏成就。', stat: '重複遊玩率 92%', tech: ['公仔／卡牌辨識', '小遊戲邏輯', '角色骨骼動畫', '成就解鎖'], ideas: ['潮流公仔包裝盒搖身一變成為 3D 互動舞台與角色變身場景', '集換式卡牌於手機瀏覽器召喚 3D 怪獸，點擊觸發炫目對戰特效', '實體桌遊結合動態 AR 骰子、聲光音效與隨機劇情事件'] },
        { id: 'marketing', name: '互動行銷與新零售', accent: '#1D5BFF', headline: '打破視覺疲勞，讓每個商品包裝都成為爆紅媒體。', summary: 'WebAR 只需網址或 QR Code，即可串聯社群廣告、戶外看板與貨架陳列，創造高互動與高分享的品牌記憶。', stat: '社群分享 4.6倍', tech: ['包裝／看板觸發', '品牌臉部濾鏡', '名單收集', 'GA4 成效追蹤'], ideas: ['商品包裝 AR 刮刮樂、互動食譜教學與即時發放會員折價券', '無需透過特定社群 App 的跨平台品牌臉部濾鏡與虛擬試戴', '快閃店與零售貨架 AR 打卡點，內建一鍵拍照與品牌邊框分享'] },
        { id: 'events', name: '展覽活動與文化觀光', accent: '#141413', headline: '將展場、城市街區與美術館升級為立體遊樂園。', summary: '透過免下載 GPS 地理 AR 路線、互動展位與多語導覽，全面提升音樂祭、商展、動物園與文創園區的參觀體驗。', stat: '展位人流 3倍', tech: ['Geo-AR 定位', 'QR 尋寶路線', '多語切換', '即時人流分析'], ideas: ['大型商展以巨型懸浮 3D 模型展示重型機具，大幅省下運輸成本', '城市或園區 QR 集章尋寶，搭配 3D 吉祥物導覽與數位紀念護照', '美術館展品說明牌解鎖策展人全息導覽與藝術品動態分解視角'] }
      ]
    },
    workflow: {
      eyebrow: '數分鐘內從靈感走到正式上線',
      title: 'ARWISDOM Studio 三步驟流程',
      steps: [
        { num: '01', bg: '#D9F93B', fg: '#141413', title: '零程式碼視覺設計', desc: '上傳 GLB/USDZ 模型、透明去背影片與音效，或使用內建 AI 生成 3D 素材，視覺化設定點擊觸發與互動測驗。' },
        { num: '02', bg: '#FF3B1D', fg: '#FAF7F0', title: '一鍵發佈網址與 QR', desc: '立即部署至自訂網域（如 madmadman.com），輸出印刷級動態 QR Code，或兩鍵嵌入現有電商網站。' },
        { num: '03', bg: '#1D5BFF', fg: '#FAF7F0', title: '即時追蹤與雲端更新', desc: '掌握掃描數、停留時長與轉換率；隨時更新檔期活動、教材或公仔動畫，無需重印任何 QR Code。' }
      ]
    },
    plans: {
      eyebrow: '尊榮訂閱與專案製作方案',
      title: '立即啟用 ARWISDOM Studio',
      monthly: '月繳',
      annual: '年繳 8 折',
      perMo: '/月',
      oneTime: '專案一次計費',
      addBtn: (n) => `加入「${n}」`,
      items: [
        { id: 'creator-pro', name: 'Creator Pro 創作者版', badge: '教育與獨立創作', monthly: 49, annual: 39, oneTime: false, highlight: false, desc: '適合教育工作者、獨立出版者與創意人快速推出互動 WebAR 專案。', perks: ['零程式碼 ARWISDOM 視覺化工作室', '支援圖像追蹤與平面 SLAM 追蹤', '每月 25,000 次 WebAR 瀏覽額度', '自訂載入畫面與高解析 QR 套件', '內建互動數據分析儀表板'] },
        { id: 'studio-premium', name: 'Studio Premium 尊榮版', badge: '最受歡迎', monthly: 149, annual: 119, oneTime: false, highlight: true, desc: '專為品牌、代理商、玩具大廠與商業出版團隊打造的全功能 WebAR 旗艦平台。', perks: ['無限專案數與百圖多目標同步追蹤', '臉部 AR、手勢互動與 GPS 地理 AR', '白牌自訂網域（支援 madmadman.com）', '3D 產品客製器 + 每月 500 AI 建模點數', '全球高速 CDN、GA4 串接與團隊協作'] },
        { id: 'turnkey-campaign', name: '客製化旗艦專案製作', badge: '專人全包', monthly: 2900, annual: 2900, oneTime: true, highlight: false, desc: '由 ARWISDOM 創意工程團隊為您從零規劃、建模、開發至上線旗艦級 WebAR 活動。', perks: ['專屬 3D 角色與產品建模動畫製作', '新品發表、AR 玩具、繪本或零售客製 UX', 'iOS Safari 與 Android Chrome 實機測試', '印刷級 QR 套件與官網嵌入程式碼', '專屬上線護航與完整成效結案報告'] }
      ]
    },
    bag: {
      title: '方案清單',
      emptyTitle: '目前尚未選擇任何方案。',
      emptySub: '加入 Studio Premium 訂閱或客製專案，立即預約專屬 Demo 體驗。',
      totalLabel: '預估總計',
      emailPlaceholder: '輸入聯絡信箱以獲取即時 Demo 權限',
      submitBtn: '預約 Studio 尊榮體驗 / 報價',
      remove: '移除',
      addedToast: (n) => `已將「${n}」加入方案清單`,
      sentToast: (e) => `已收到預約！Demo 資訊將寄至 ${e}`
    },
    footer: '© 2026 ARWISDOM Studio. 瀏覽器原生 WebAR 平台與創意實驗室。'
  },

  ja: {
    pageTitle: 'ARWISDOM Studio Premium — WebARプラットフォーム | madmadman.com',
    ticker: [
      'ARWISDOM STUDIO PREMIUM · MADMADMAN.COM',
      'アプリ不要！iOS＆Androidブラウザで即起動するWebAR',
      '教育 · 新製品ローンチ · AR出版 · ARトイ · マーケティング',
      '独自ドメイン対応・リアルタイム分析完備'
    ],
    nav: { features: '機能一覧', apps: '活用シーン', workflow: '導入ステップ', plans: 'プレミアムプラン', bag: 'プランバッグ' },
    hero: {
      eyebrow: 'ARWISDOM STUDIO PREMIUM · WEBARプラットフォーム',
      title: 'スキャンひとつで、あらゆるモノが3Dの世界へ。',
      copy: '専用アプリのダウンロードは一切不要。モバイルブラウザだけで高度なAR体験を制作・公開・分析できます。教育、新製品発表、インタラクティブAR出版、ARトイ、話題のマーケティング施策に最適です。',
      cta1: 'WebAR機能をすべて見る →',
      cta2: '活用事例を見る',
      cardTag: 'ARWISDOM WEBAR ライブ体験',
      subTitle: 'ホログラム新製品お披露目＆ARパッケージ',
      subDesc: '商品箱やポスター、書籍をスキャンして実寸3Dモデルと購入導線を即起動。',
      stats: [
        { val: '0 アプリ', label: 'ブラウザで即起動' },
        { val: '35億台+', label: 'iOS / Android対応' },
        { val: '4.8倍', label: '平均滞在時間アップ' }
      ]
    },
    feat: {
      eyebrow: 'プラットフォーム全機能',
      title: 'ARWISDOM Studio Premium の主要機能',
      sub: 'ノーコードの直感的な3Dエディタから高度なトラッキング、独自ドメイン配信、アクセス解析まで、すべてがブラウザ完結。',
      cats: { All: 'すべて', Tracking: 'トラッキング', Studio: '制作スタジオ', Publishing: '配信・分析' },
      items: [
        { title: 'アプリ不要の即時起動', cat: 'Publishing', tag: 'コア機能', color: '#FF3B1D', desc: 'QRコードやNFC、URLからiOS Safari・Android Chromeで直接起動。離脱率を大幅に削減します。' },
        { title: '画像・最大100枚マルチ認識', cat: 'Tracking', tag: '最大100種', color: '#1D5BFF', desc: 'ポスター、書籍ページ、トレカ、商品パッケージを高精度に同時認識しスムーズに演出を切替。' },
        { title: '空間・平面SLAMトラッキング', cat: 'Tracking', tag: '6DOF', color: '#1D5BFF', desc: 'テーブルや床、屋外空間に実寸大の3D商品やキャラクターをリアルに配置できます。' },
        { title: '顔認識・ハンドジェスチャーAR', cat: 'Tracking', tag: '体験型', color: '#1D5BFF', desc: 'ブラウザ標準でメガネやコスメのバーチャル試着や、非接触の手の動きによる演出に対応。' },
        { title: 'GPS・ロケーションAR', cat: 'Tracking', tag: '屋外連動', color: '#1D5BFF', desc: '緯度経度に連動したARアート、街歩きスタンプラリー、キャンパスツアーを自在に構築。' },
        { title: 'ノーコード・ロジックエディタ', cat: 'Studio', tag: 'NO-CODE', color: '#D9F93B', desc: 'ドラッグ＆ドロップで3D配置、アニメーション、分岐クイズ、タップ演出をコード不要で作成。' },
        { title: 'GLB/USDZ・透過動画対応', cat: 'Studio', tag: 'リッチ表現', color: '#D9F93B', desc: 'PBRライティング、ボーンアニメーション、立体音響、背景透過ホログラム動画に完全対応。' },
        { title: '3D商品コンフィギュレーター', cat: 'Studio', tag: 'EC連携', color: '#D9F93B', desc: 'AR空間上で色・素材・パーツをリアルタイムに変更し、そのままEC購入ページへ誘導。' },
        { title: 'AI 3Dアセット＆テクスチャ生成', cat: 'Studio', tag: 'AI搭載', color: '#D9F93B', desc: 'モバイル向けに軽量化された3Dオブジェクトやオリジナル質感をスタジオ内でAI生成。' },
        { title: '独自ドメイン・ホワイトラベル', cat: 'Publishing', tag: 'プレミアム', color: '#FF3B1D', desc: 'madmadman.com など自社ドメインで配信可能。起動画面も自由にカスタマイズできます。' },
        { title: '2クリックでWebサイト埋め込み', cat: 'Publishing', tag: '簡単連携', color: '#FF3B1D', desc: 'ShopifyやWooCommerce、ブランドLPにインタラクティブな3D/ARビューアーを即組み込み。' },
        { title: 'リアルタイム分析＆CRM連携', cat: 'Publishing', tag: '効果測定', color: '#FF3B1D', desc: 'スキャン数・滞在時間・CTAクリック率を可視化し、GA4やWebhookへシームレスに連携。' }
      ]
    },
    apps: {
      eyebrow: 'WEBARが輝く活用分野',
      title: 'あらゆるビジネス・教育・エンタメを加速',
      sub: '業界タブを選ぶと、ARWISDOM WebARならではの導入メリットと具体的な企画アイデアをご確認いただけます。',
      impactLabel: '期待できる効果',
      useCasesHeading: 'おすすめWebAR活用アイデア',
      ctaLink: 'Studio Premiumで制作を始める →',
      items: [
        { id: 'education', name: '教育・STEM学習', accent: '#1D5BFF', headline: '平面の教科書を、触って学べる3Dラボへ。', summary: '複雑な構造も立体で直感的に理解。学校のタブレットや生徒のスマホでアプリ管理なしにすぐ導入できます。', stat: '理解・定着率 +78%', tech: ['画像トラッキング', '3D断面モデル', 'インタラクティブクイズ', '音声解説'], ideas: ['教科書の図をスキャンして人体解剖、分子構造、太陽系の動きを3Dで観察', 'スキャンするとネイティブ発音とキャラクターが動き出すAR語学フラッシュカード', '歴史的建造物の復元CGや、博物館・キャンパスでのセルフARガイドツアー'] },
        { id: 'launch', name: '新製品ローンチ', accent: '#FF3B1D', headline: '発売前から、メディアも顧客も自宅で「実寸アンボックス」。', summary: '静止画のティザーを超えて、記者やインフルエンサー、購入検討者のデスクに実寸大3D製品を届けます。', stat: '購買意欲 3.2倍', tech: ['空間SLAM', '3Dコンフィギュレーター', 'ワンタップ購入', '独自ドメイン'], ideas: ['プレス向け招待状のQRから360°回転する新製品ホログラムを召喚', 'ローンチ特設サイトにカラー・仕様切替できるWebARビューアーを埋め込み', 'スニーカー、家電、家具の「部屋に置いてみる」1:1スケール試着・試置体験'] },
        { id: 'publishing', name: 'インタラクティブAR出版', accent: '#141413', headline: '印刷後も進化し続ける、声と動きのある本・紙媒体。', summary: '紙の魅力とデジタル演出を融合。各ページに3D演出や著者コメントを紐づけ、発売後もクラウドから更新可能です。', stat: '平均滞在 5.4分', tech: ['複数ページ認識', '透過動画', '立体音響', 'クラウド即時更新'], ideas: ['キャラクターが飛び出し、読み聞かせ音声と連動する次世代AR児童絵本', '雑誌・アートジン・図録からメイキング映像や3D作品解説をオーバーレイ再生', '限定レコードジャケットやポスター、グリーティングカードに隠された限定映像'] },
        { id: 'toys', name: 'ARトイ＆コレクティブル', accent: '#FF3B1D', headline: 'リアル×デジタルの「フィジタル遊び」で熱狂的なファンを育成。', summary: 'フィギュア、ブラインドボックス、ボードゲームにデジタルの魔法をプラス。スキャンするたびに新しい遊びが広がります。', stat: 'リピート率 92%', tech: ['トイ・カード認識', 'ミニゲームロジック', '3Dアニメーション', '報酬アンロック'], ideas: ['ソフビやフィギュアのパッケージ箱がそのまま3Dプレイセットに早変わり', 'トレーディングカードから3Dモンスターが出現し、ブラウザ上でタップバトル', 'ボードゲームに連動するARダイス、効果音、ランダムイベント演出'] },
        { id: 'marketing', name: 'マーケティング＆リテール', accent: '#1D5BFF', headline: 'すべてのパッケージを、SNSで拡散される体験メディアへ。', summary: 'URLやQRだけで起動するため、SNS広告・屋外看板・店頭POP・商品パッケージからシームレスに誘導できます。', stat: 'SNSシェア 4.6倍', tech: ['QR / OOH連動', '顔フィルター', 'リード獲得', 'GA4連携'], ideas: ['商品パッケージ上で遊べるARスクラッチ抽選・レシピ動画・即時クーポン配布', '特定SNSアプリ不要で誰でも使えるブランド限定フェイストライオン＆フィルター', 'ポップアップストアや店頭棚に設置するARフォトスポット＆シェアフレーム'] },
        { id: 'events', name: 'イベント・観光・ギャラリー', accent: '#141413', headline: '展示会場や街全体、美術館をインタラクティブな体験空間に。', summary: 'アプリ不要のGPSスタンプラリーや多言語AR解説で、フェス・展示会・動物園・観光地の回遊率を高めます。', stat: 'ブース来場 3倍', tech: ['Geo-AR', 'QRラリー', '多言語対応', 'リアルタイム計測'], ideas: ['大型機材を持ち込めない展示会ブースで、実寸大の巨大3Dデモを空間投影', '街歩きや動物園のQR宝探しラリー（ARガイドキャラクター＆デジタルスタンプ付）', '美術館のキャプションから学芸員のホログラム解説や作品の動的レイヤーを表示'] }
      ]
    },
    workflow: {
      eyebrow: 'アイデアから公開まで数分で完了',
      title: 'ARWISDOM Studio の3ステップ',
      steps: [
        { num: '01', bg: '#D9F93B', fg: '#141413', title: 'ノーコードで視覚的に制作', desc: 'GLB/USDZモデルや透過動画、音声をアップロード。AI生成やタップ演出・クイズ設定も直感的に完結します。' },
        { num: '02', bg: '#FF3B1D', fg: '#FAF7F0', title: 'URL・QR・サイト埋め込み配信', desc: 'madmadman.com などの独自ドメインへ即時公開。印刷用QRの発行やECサイトへの組み込みもワンクリック。' },
        { num: '03', bg: '#1D5BFF', fg: '#FAF7F0', title: 'リアルタイム計測＆即時更新', desc: 'スキャン数や滞在時間、クリック率を分析。QRを再印刷せずに季節キャンペーンや教材内容をいつでも更新可能。' }
      ]
    },
    plans: {
      eyebrow: 'プレミアムプラン＆受託制作パッケージ',
      title: 'ARWISDOM Studio を今すぐ導入',
      monthly: '月払い',
      annual: '年払い 20%OFF',
      perMo: '/月',
      oneTime: '買い切り制作',
      addBtn: (n) => `${n} を追加`,
      items: [
        { id: 'creator-pro', name: 'Creator Pro', badge: '教育・個人クリエイター', monthly: 49, annual: 39, oneTime: false, highlight: false, desc: '教育機関、個人出版、クリエイターがスピーディにWebARを公開するための定番プラン。', perks: ['ノーコード ARWISDOM ビジュアルスタジオ', '画像認識・空間SLAMトラッキング対応', '月間25,000 WebARビュー付属', 'カスタム起動画面＆印刷用QRキット', '標準アナリティクスダッシュボード'] },
        { id: 'studio-premium', name: 'Studio Premium', badge: '一番人気', monthly: 149, annual: 119, oneTime: false, highlight: true, desc: 'ブランド、代理店、トイメーカー、商業出版向けのフルスペックWebARプラットフォーム。', perks: ['プロジェクト無制限＆最大100枚マルチ認識', '顔AR・ハンドジェスチャー・GPS Geo-AR対応', '独自ドメイン完全ホワイトラベル (madmadman.com)', '3Dコンフィギュレーター + 月500 AI生成クレジット', '高速CDN、GA4/CRM連携＆チーム共同編集'] },
        { id: 'turnkey-campaign', name: 'ターンキーAR制作パック', badge: '丸ごとお任せ', monthly: 2900, annual: 2900, oneTime: true, highlight: false, desc: 'ARWISDOM専門チームが企画・3D制作・UX設計・公開までワンストップで担当します。', perks: ['オリジナル3Dモデリング＆キャラクター演出', 'ローンチ・トイ・出版・小売向けカスタムUX', 'iOS Safari / Android Chrome 実機QA検証', '印刷対応QRキット＆Webサイト埋め込みコード', 'ローンチ伴走サポート＆効果測定レポート'] }
      ]
    },
    bag: {
      title: 'プランバッグ',
      emptyTitle: 'プランバッグは空です。',
      emptySub: 'Studio Premiumプランまたは制作パックを追加してデモをご依頼ください。',
      totalLabel: 'お見積り合計',
      emailPlaceholder: 'デモ案内用のメールアドレスを入力',
      submitBtn: 'デモ体験・お見積りを申し込む',
      remove: '削除',
      addedToast: (n) => `「${n}」をバッグに追加しました`,
      sentToast: (e) => `${e} 宛にデモリクエストを受け付けました！`
    },
    footer: '© 2026 ARWISDOM Studio. ブラウザ完結型WebARプラットフォーム＆クリエイティブラボ。'
  }
};

const state = {
  lang: localStorage.getItem('arwisdom_lang') || 'en',
  featureFilter: 'All',
  appIdx: 0,
  billing: 'monthly',
  bag: JSON.parse(localStorage.getItem('arwisdom_bag') || '[]')
};

if (!I18N[state.lang]) state.lang = 'en';
const t = () => I18N[state.lang];

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

function renderAll() {
  const d = t();
  document.documentElement.lang = state.lang;
  document.title = d.pageTitle;
  localStorage.setItem('arwisdom_lang', state.lang);

  document.querySelectorAll('#lang-switcher button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });

  const group = (arr) => `<div class="ticker-group">${arr.map((s, i) => `<span>${s}</span><span style="color:${['#D9F93B','#FF3B1D','#1D5BFF','#D9F93B'][i%4]}">${['★','●','▲','★'][i%4]}</span>`).join('')}</div>`;
  document.getElementById('ticker-track').innerHTML = group(d.ticker) + group(d.ticker);

  document.getElementById('nav-features').textContent = d.nav.features;
  document.getElementById('nav-apps').textContent = d.nav.apps;
  document.getElementById('nav-workflow').textContent = d.nav.workflow;
  document.getElementById('nav-plans').textContent = d.nav.plans;
  document.getElementById('bag-btn-label').textContent = d.nav.bag;

  document.getElementById('hero-eyebrow').textContent = d.hero.eyebrow;
  document.getElementById('hero-title').textContent = d.hero.title;
  document.getElementById('hero-copy').textContent = d.hero.copy;
  document.getElementById('hero-cta-primary').textContent = d.hero.cta1;
  document.getElementById('hero-cta-secondary').textContent = d.hero.cta2;
  document.getElementById('hero-card-tag').textContent = d.hero.cardTag;
  document.getElementById('subcard-title').textContent = d.hero.subTitle;
  document.getElementById('subcard-desc').textContent = d.hero.subDesc;
  document.getElementById('hero-stats').innerHTML = d.hero.stats.map(s => `<div><p class="stat-val mono">${s.val}</p><p class="stat-label">${s.label}</p></div>`).join('');

  document.getElementById('wf-eyebrow').textContent = d.workflow.eyebrow;
  document.getElementById('wf-title').textContent = d.workflow.title;
  document.getElementById('workflow-grid').innerHTML = d.workflow.steps.map(st => `
    <div class="step-card">
      <span class="tag-pill mono" style="width:40px;height:40px;display:grid;place-items:center;font-size:15px;background:${st.bg};color:${st.fg};">${st.num}</span>
      <h3 style="margin:4px 0 0;font-size:18px;">${st.title}</h3>
      <p style="margin:0;font-size:14px;color:var(--muted);">${st.desc}</p>
    </div>
  `).join('');

  document.getElementById('footer-copy').textContent = d.footer;
  document.getElementById('drawer-title').textContent = d.bag.title;
  document.getElementById('bag-total-label').textContent = d.bag.totalLabel;
  document.getElementById('brief-email').placeholder = d.bag.emailPlaceholder;
  document.getElementById('brief-submit-btn').textContent = d.bag.submitBtn;

  renderShowcaseAndInfographics();
  renderFeatures();
  renderApplications();
  renderPlans();
  renderBag();
}

const VISUAL_DATA = {
  en: {
    galEyebrow: 'VISUAL SHOWCASE · REAL-WORLD MAGIC',
    galTitle: 'Designed to Turn Heads Across Every Medium',
    galSub: 'From interactive STEM encyclopedias to collectible phygital toys and holographic product drops.',
    gallery: [
      { idx: '01 / EDUCATION & PUBLISHING', span: 'gal-card-wide', img: 'assets/arwisdom-education.jpg', title: 'Living Textbooks & 3D STEM Labs', desc: 'Scan any diagram to launch animated molecules, anatomy cutaways, and interactive audio quizzes.' },
      { idx: '02 / PRODUCT LAUNCH', span: 'gal-card-narrow', img: 'assets/arwisdom-launch.jpg', title: '1:1 Holographic Unboxings', desc: 'Put press kits and retail launches directly on the buyer’s desk before release day.' },
      { idx: '03 / AR TOYS & RETAIL', span: 'gal-card-narrow', img: 'assets/arwisdom-toys.jpg', title: 'Phygital Vinyl Toys & Packaging', desc: 'Turn collectible boxes and figurines into living 3D characters and unlockable mini-games.' },
      { idx: '04 / STORYTELLING', span: 'gal-card-wide', img: 'assets/arwisdom-hero.jpg', title: 'Interactive AR Books & Creative Merch', desc: 'Multi-page image tracking bridges print art with rich browser-native 3D animation.' }
    ],
    infoEyebrow: 'WEBAR PERFORMANCE INFOGRAPHIC',
    infoTitle: 'Why Browser-Native WebAR Outperforms Apps & Static Print',
    infoSub: 'Removing the App Store download barrier unlocks dramatically higher scan completion, dwell time, and conversion.',
    kpis: [
      { pct: 98, val: '98%', color: '#FF3B1D', title: 'Instant Open Rate', sub: 'Zero app download drop-off' },
      { pct: 78, val: '+78%', color: '#1D5BFF', title: 'Learning Recall', sub: 'Interactive 3D vs flat print' },
      { pct: 86, val: '4.8×', color: '#141413', title: 'Dwell Time Lift', sub: 'Avg. 3–5 min per session' },
      { pct: 92, val: '92%', color: '#FF3B1D', title: 'Repeat Play Rate', sub: 'Phygital toys & AR books' }
    ],
    cmpTitle: 'Channel Benchmark: WebAR vs. Native App vs. Static',
    cmpRows: [
      { label: 'Audience Completion Rate', webar: 94, app: 28, stat: 42, note: '94% vs 28%' },
      { label: 'Engagement & Dwell Depth', webar: 92, app: 76, stat: 22, note: '4.8× vs Static' },
      { label: 'Update Speed (No Store Review)', webar: 98, app: 34, stat: 10, note: 'Instant Cloud' },
      { label: 'Organic Social Shareability', webar: 88, app: 41, stat: 18, note: 'URL / QR Native' }
    ],
    archTitle: 'ARWISDOM × Cloudflare Edge Architecture',
    archSub: 'Built on madmadman.com for sub-second global WebAR delivery.',
    archNodes: [
      { code: 'QR', bg: '#D9F93B', fg: '#141413', title: '1. Physical Trigger', desc: 'Scan book page, toy box, poster, NFC, or ad link' },
      { code: 'AR', bg: '#FF3B1D', fg: '#FAF7F0', title: '2. Browser WebAR Engine', desc: 'iOS Safari & Android Chrome — Image, SLAM, Face & Geo' },
      { code: 'R2', bg: '#1D5BFF', fg: '#FAF7F0', title: '3. Cloudflare R2 3D CDN', desc: 'Zero-egress streaming for .GLB, .USDZ & alpha video' },
      { code: 'D1', bg: '#FAF7F0', fg: '#141413', title: '4. Cloudflare D1 Analytics', desc: 'Real-time scans, conversions, leads & live updates' }
    ]
  },
  'zh-Hant': {
    galEyebrow: '視覺實景展示 · 虛實整合魅力',
    galTitle: '橫跨出版、潮玩與新品發表的質感互動畫面',
    galSub: '從立體 STEM 百科全書到會活過來的潮流公仔與全息新品開箱，每一幀都令人驚豔。',
    gallery: [
      { idx: '01 / 互動教育與出版', span: 'gal-card-wide', img: 'assets/arwisdom-education.jpg', title: '會動的立體教科書與 3D 實驗室', desc: '掃描課本圖解即刻浮現分子結構、人體剖面與互動語音測驗。' },
      { idx: '02 / 新品發表會', span: 'gal-card-narrow', img: 'assets/arwisdom-launch.jpg', title: '1:1 全息立體新品搶先開箱', desc: '上市前就把 3D 新品直接送到媒體與買家書桌上零距離鑑賞。' },
      { idx: '03 / AR 玩具與新零售', span: 'gal-card-narrow', img: 'assets/arwisdom-toys.jpg', title: '虛實整合潮流公仔與互動包裝', desc: '讓盲盒、公仔與包裝盒變身為 3D 互動角色與可解鎖小遊戲。' },
      { idx: '04 / 沉浸敘事體驗', span: 'gal-card-wide', img: 'assets/arwisdom-hero.jpg', title: 'AR 立體繪本與創意周邊商品', desc: '多頁圖像追蹤串聯紙本藝術與流暢的瀏覽器原生 3D 動畫。' }
    ],
    infoEyebrow: 'WEBAR 數據資訊圖表',
    infoTitle: '為什麼免下載 WebAR 遠勝傳統 App 與靜態平面？',
    infoSub: '徹底消除下載 App 的門檻，大幅拉升掃描完成率、停留時間與購買轉換。',
    kpis: [
      { pct: 98, val: '98%', color: '#FF3B1D', title: '即時開啟率', sub: '免下載 App 零流失' },
      { pct: 78, val: '+78%', color: '#1D5BFF', title: '知識記憶留存', sub: '3D 互動 vs 靜態平面' },
      { pct: 86, val: '4.8×', color: '#141413', title: '停留時間倍增', sub: '單次互動達 3–5 分鐘' },
      { pct: 92, val: '92%', color: '#FF3B1D', title: '重複遊玩率', sub: 'AR 玩具與互動繪本' }
    ],
    cmpTitle: '媒介效益對比：WebAR vs. 原生 App vs. 靜態平面',
    cmpRows: [
      { label: '受眾掃描啟動完成率', webar: 94, app: 28, stat: 42, note: '94% vs 28%' },
      { label: '互動深度與停留時長', webar: 92, app: 76, stat: 22, note: '靜態 4.8 倍' },
      { label: '內容雲端更新速度', webar: 98, app: 34, stat: 10, note: '免審核即時改' },
      { label: '社群自發分享擴散力', webar: 88, app: 41, stat: 18, note: '網址即分享' }
    ],
    archTitle: 'ARWISDOM × Cloudflare 邊緣架構',
    archSub: '部署於 madmadman.com，實現全球毫秒級 WebAR 載入。',
    archNodes: [
      { code: 'QR', bg: '#D9F93B', fg: '#141413', title: '1. 實體觸發入口', desc: '掃描書頁、公仔盒、海報、NFC 或社群連結' },
      { code: 'AR', bg: '#FF3B1D', fg: '#FAF7F0', title: '2. 瀏覽器 WebAR 引擎', desc: 'iOS Safari / Android Chrome 原生支援多模追蹤' },
      { code: 'R2', bg: '#1D5BFF', fg: '#FAF7F0', title: '3. Cloudflare R2 3D 加速', desc: '零流量費高速串流 .GLB / .USDZ 與去背影片' },
      { code: 'D1', bg: '#FAF7F0', fg: '#141413', title: '4. Cloudflare D1 即時分析', desc: '即時紀錄掃描數、名單轉換與雲端內容更新' }
    ]
  },
  ja: {
    galEyebrow: 'ビジュアルショーケース · 体験デザイン',
    galTitle: 'あらゆる媒体を魅了する洗練されたWebAR表現',
    galSub: '立体STEM図鑑からフィジタルトイ、ホログラム新製品発表まで、記憶に残る体験をデザイン。',
    gallery: [
      { idx: '01 / 教育・AR出版', span: 'gal-card-wide', img: 'assets/arwisdom-education.jpg', title: '動き出す教科書＆3D STEMラボ', desc: '図版をスキャンするだけで分子構造や人体解剖、音声クイズが立体展開。' },
      { idx: '02 / 新製品ローンチ', span: 'gal-card-narrow', img: 'assets/arwisdom-launch.jpg', title: '実寸大ホログラム・アンボックス', desc: '発売前からメディアや顧客のデスクに3D製品を届け、細部まで訴求。' },
      { idx: '03 / ARトイ・リテール', span: 'gal-card-narrow', img: 'assets/arwisdom-toys.jpg', title: 'フィジタル・ソフビ＆ARパッケージ', desc: 'コレクタブルフィギュアや商品箱を3Dキャラやミニゲームへ拡張。' },
      { idx: '04 / ストーリーテリング', span: 'gal-card-wide', img: 'assets/arwisdom-hero.jpg', title: '次世代AR絵本＆クリエイティブグッズ', desc: '複数ページ認識により、紙の魅力とブラウザ3Dアニメーションを融合。' }
    ],
    infoEyebrow: 'WEBAR パフォーマンス・インフォグラフィック',
    infoTitle: 'なぜWebARはネイティブアプリや紙媒体を圧倒するのか',
    infoSub: 'アプリDLの壁をなくすことで、起動完了率・滞在時間・購買意欲が劇的に向上します。',
    kpis: [
      { pct: 98, val: '98%', color: '#FF3B1D', title: '即時起動率', sub: 'アプリDL離脱ゼロ' },
      { pct: 78, val: '+78%', color: '#1D5BFF', title: '学習定着率', sub: '3D体験 vs 平面教材' },
      { pct: 86, val: '4.8×', color: '#141413', title: '滞在時間アップ', sub: '平均3〜5分の没入体験' },
      { pct: 92, val: '92%', color: '#FF3B1D', title: 'リピート率', sub: 'ARトイ＆インタラクティブ本' }
    ],
    cmpTitle: 'チャネル比較：WebAR vs. ネイティブアプリ vs. 静止画',
    cmpRows: [
      { label: 'ユーザー起動・体験完了率', webar: 94, app: 28, stat: 42, note: '94% vs 28%' },
      { label: 'エンゲージメント・滞在深度', webar: 92, app: 76, stat: 22, note: '静止画の4.8倍' },
      { label: '更新スピード（審査不要）', webar: 98, app: 34, stat: 10, note: 'クラウド即時反映' },
      { label: 'SNSシェア拡散性', webar: 88, app: 41, stat: 18, note: 'URL / QRで即共有' }
    ],
    archTitle: 'ARWISDOM × Cloudflare エッジ構成',
    archSub: 'madmadman.com 上で世界最速クラスのWebAR配信を実現。',
    archNodes: [
      { code: 'QR', bg: '#D9F93B', fg: '#141413', title: '1. リアル接点トリガー', desc: '書籍、トイ箱、ポスター、NFC、SNSリンクから起動' },
      { code: 'AR', bg: '#FF3B1D', fg: '#FAF7F0', title: '2. ブラウザWebARエンジン', desc: 'iOS Safari / Android Chrome で画像・SLAM・顔・Geo対応' },
      { code: 'R2', bg: '#1D5BFF', fg: '#FAF7F0', title: '3. Cloudflare R2 3D配信', desc: '転送料ゼロで .GLB / .USDZ・透過動画を高速配信' },
      { code: 'D1', bg: '#FAF7F0', fg: '#141413', title: '4. Cloudflare D1 分析基盤', desc: 'スキャン数・CV・リード獲得をリアルタイム集計' }
    ]
  }
};

function renderShowcaseAndInfographics() {
  const v = VISUAL_DATA[state.lang] || VISUAL_DATA.en;

  document.getElementById('gal-eyebrow').textContent = v.galEyebrow;
  document.getElementById('gal-title').textContent = v.galTitle;
  document.getElementById('gal-sub').textContent = v.galSub;
  document.getElementById('editorial-gallery').innerHTML = v.gallery.map(item => `
    <article class="gal-card ${item.span}">
      <div class="gal-media">
        <span class="gal-index mono">${item.idx}</span>
        <img src="${item.img}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="gal-caption">
        <div>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
      </div>
    </article>
  `).join('');

  document.getElementById('info-eyebrow').textContent = v.infoEyebrow;
  document.getElementById('info-title').textContent = v.infoTitle;
  document.getElementById('info-sub').textContent = v.infoSub;

  const R = 36;
  const C = 2 * Math.PI * R;
  document.getElementById('kpi-rings-grid').innerHTML = v.kpis.map(k => {
    const dash = ((100 - k.pct) / 100) * C;
    return `
      <div class="kpi-ring-card">
        <div class="kpi-ring-wrap">
          <svg width="88" height="88" viewBox="0 0 88 88">
            <circle cx="44" cy="44" r="${R}" fill="none" stroke="#EFECE3" stroke-width="8" />
            <circle cx="44" cy="44" r="${R}" fill="none" stroke="${k.color}" stroke-width="8"
              stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${dash.toFixed(1)}"
              transform="rotate(-90 44 44)" />
          </svg>
          <span class="kpi-ring-val mono">${k.val}</span>
        </div>
        <p class="kpi-ring-title">${k.title}</p>
        <p class="kpi-ring-sub">${k.sub}</p>
      </div>
    `;
  }).join('');

  document.getElementById('cmp-title').textContent = v.cmpTitle;
  document.getElementById('comparison-bars').innerHTML = v.cmpRows.map(r => `
    <div>
      <div class="cmp-row-head">
        <span>${r.label}</span>
        <span class="mono" style="color:var(--vermilion);font-size:12px;">${r.note}</span>
      </div>
      <div class="cmp-bars-stack">
        <div class="cmp-track"><div class="cmp-fill" style="width:${r.webar}%;background:#FF3B1D"></div></div>
        <div class="cmp-track"><div class="cmp-fill" style="width:${r.app}%;background:#1D5BFF"></div></div>
        <div class="cmp-track"><div class="cmp-fill" style="width:${r.stat}%;background:#B9B5AA"></div></div>
      </div>
    </div>
  `).join('');

  document.getElementById('arch-title').textContent = v.archTitle;
  document.getElementById('arch-sub').textContent = v.archSub;
  document.getElementById('arch-flow').innerHTML = v.archNodes.map((n, i) => `
    <div class="arch-node">
      <span class="arch-badge mono" style="background:${n.bg};color:${n.fg};">${n.code}</span>
      <div>
        <strong style="display:block;font-size:13px;color:#FAF7F0;">${n.title}</strong>
        <span style="font-size:12px;color:rgba(250,247,240,0.75);">${n.desc}</span>
      </div>
    </div>
    ${i < v.archNodes.length - 1 ? '<div class="arch-arrow mono">↓</div>' : ''}
  `).join('');
}

function renderFeatures() {
  const d = t().feat;
  document.getElementById('feat-eyebrow').textContent = d.eyebrow;
  document.getElementById('feat-title').textContent = d.title;
  document.getElementById('feat-sub').textContent = d.sub;

  const filterEl = document.getElementById('feature-filters');
  filterEl.innerHTML = Object.entries(d.cats).map(([k, label]) =>
    `<button type="button" class="tab-btn ${state.featureFilter === k ? 'active' : ''}" data-fcat="${k}">${label}</button>`
  ).join('');
  filterEl.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    state.featureFilter = b.dataset.fcat;
    renderFeatures();
  }));

  const list = state.featureFilter === 'All' ? d.items : d.items.filter(f => f.cat === state.featureFilter);
  document.getElementById('features-grid').innerHTML = list.map(f => `
    <article class="feature-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <span class="tag-pill mono" style="background:${f.color};color:${f.color === '#D9F93B' ? '#141413' : '#FAF7F0'};">${f.tag}</span>
        <span class="mono" style="font-size:12px;color:var(--muted);">${d.cats[f.cat] || f.cat}</span>
      </div>
      <h3 style="margin:0;font-size:16px;">${f.title}</h3>
      <p style="margin:0;font-size:14px;color:var(--muted);">${f.desc}</p>
    </article>
  `).join('');
}

function renderApplications() {
  const d = t().apps;
  document.getElementById('apps-eyebrow').textContent = d.eyebrow;
  document.getElementById('apps-title').textContent = d.title;
  document.getElementById('apps-sub').textContent = d.sub;

  const tabsEl = document.getElementById('app-tabs');
  tabsEl.innerHTML = d.items.map((a, idx) =>
    `<button type="button" class="tab-btn ${idx === state.appIdx ? 'active' : ''}" data-app="${idx}">${a.name}</button>`
  ).join('');
  tabsEl.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    state.appIdx = Number(b.dataset.app);
    renderApplications();
  }));

  const a = d.items[state.appIdx];
  document.getElementById('app-spotlight').innerHTML = `
    <div class="spotlight-grid">
      <div class="spotlight-left" style="background:${a.accent};">
        <div>
          <span class="tag-pill mono" style="background:#D9F93B;color:#141413;margin-bottom:12px;">${a.name}</span>
          <h3 style="margin:8px 0 10px;font-size:24px;line-height:1.18;">${a.headline}</h3>
          <p style="margin:0;font-size:14px;opacity:0.92;">${a.summary}</p>
        </div>
        <div style="padding-top:14px;border-top:1px solid rgba(250,247,240,0.28);display:flex;justify-content:space-between;align-items:center;">
          <span class="mono" style="font-size:12px;">${d.impactLabel}</span>
          <span class="tag-pill mono" style="background:#141413;color:#D9F93B;">${a.stat}</span>
        </div>
      </div>
      <div class="spotlight-right">
        <div>
          <p class="mono" style="font-size:12px;color:var(--muted);margin:0 0 12px;font-weight:700;">${d.useCasesHeading}</p>
          <ul class="idea-list">
            ${a.ideas.map((idea, i) => `<li><span class="idea-num mono">${i + 1}</span><span>${idea}</span></li>`).join('')}
          </ul>
        </div>
        <div style="padding-top:14px;border-top:1px solid rgba(20,20,19,0.14);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div class="tech-list">${a.tech.map(tk => `<span class="tech-chip mono">${tk}</span>`).join('')}</div>
          <a href="#plans" style="font-size:13px;font-weight:800;color:var(--vermilion);text-decoration:none;">${d.ctaLink}</a>
        </div>
      </div>
    </div>
  `;

  document.getElementById('app-cards-overview').innerHTML = d.items.map((app, idx) => `
    <button type="button" class="overview-btn ${idx === state.appIdx ? 'active' : ''}" data-pick-app="${idx}">
      <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;">
        <strong style="font-size:14px;">${app.name}</strong>
        <span class="mono" style="font-size:12px;color:var(--vermilion);font-weight:700;">${app.stat}</span>
      </div>
      <p style="margin:0;font-size:12px;color:var(--muted);">${app.headline}</p>
    </button>
  `).join('');
  document.querySelectorAll('[data-pick-app]').forEach(b => b.addEventListener('click', () => {
    state.appIdx = Number(b.dataset.pickApp);
    renderApplications();
  }));
}

function renderPlans() {
  const d = t().plans;
  document.getElementById('plans-eyebrow').textContent = d.eyebrow;
  document.getElementById('plans-title').textContent = d.title;

  const mBtn = document.getElementById('bill-monthly');
  const aBtn = document.getElementById('bill-annual');
  mBtn.textContent = d.monthly;
  aBtn.textContent = d.annual;
  mBtn.classList.toggle('active', state.billing === 'monthly');
  aBtn.classList.toggle('active', state.billing === 'annual');

  document.getElementById('plans-grid').innerHTML = d.items.map(p => {
    const price = state.billing === 'annual' ? p.annual : p.monthly;
    const unit = p.oneTime ? d.oneTime : d.perMo;
    return `
      <div class="plan-card ${p.highlight ? 'featured' : ''}">
        <div>
          <span class="tag-pill mono" style="background:${p.highlight ? '#D9F93B' : 'var(--bg)'};">${p.badge}</span>
          <h3 style="margin:12px 0 6px;font-size:20px;">${p.name}</h3>
          <p style="margin:0 0 12px;font-size:13px;color:var(--muted);">${p.desc}</p>
          <div style="margin-bottom:14px;">
            <span class="mono" style="font-size:28px;font-weight:900;">$${price.toLocaleString()}</span>
            <span class="mono" style="font-size:12px;color:var(--muted);">${unit}</span>
          </div>
          <ul style="list-style:none;padding:12px 0 0;margin:0;border-top:1px solid rgba(20,20,19,0.14);display:flex;flex-direction:column;gap:8px;font-size:13px;color:var(--muted);">
            ${p.perks.map(pk => `<li><strong style="color:var(--cobalt);">✓</strong> ${pk}</li>`).join('')}
          </ul>
        </div>
        <button type="button" data-add-plan="${p.id}" class="btn ${p.highlight ? 'btn-primary' : 'btn-citrus'}" style="width:100%;padding:12px;">
          ${d.addBtn(p.name)}
        </button>
      </div>
    `;
  }).join('');

  document.querySelectorAll('[data-add-plan]').forEach(btn => btn.addEventListener('click', () => {
    const plan = t().plans.items.find(x => x.id === btn.dataset.addPlan);
    const existing = state.bag.find(i => i.planId === plan.id && i.billing === state.billing);
    if (existing) existing.qty++;
    else state.bag.push({ planId: plan.id, billing: state.billing, qty: 1 });
    localStorage.setItem('arwisdom_bag', JSON.stringify(state.bag));
    renderBag();
    showToast(t().bag.addedToast(plan.name));
  }));
}

function renderBag() {
  const d = t();
  const count = state.bag.reduce((s, i) => s + i.qty, 0);
  let total = 0;
  const rows = state.bag.map((item, idx) => {
    const plan = d.plans.items.find(p => p.id === item.planId);
    const price = item.billing === 'annual' ? plan.annual : plan.monthly;
    total += price * item.qty;
    const suffix = plan.oneTime ? d.plans.oneTime : (item.billing === 'annual' ? d.plans.annual : d.plans.monthly);
    return `
      <div class="bag-row">
        <div style="min-width:0;">
          <strong style="display:block;font-size:14px;">${plan.name} (${suffix})</strong>
          <span class="mono" style="font-size:12px;color:var(--muted);">$${price.toLocaleString()} × ${item.qty}</span>
        </div>
        <button type="button" data-rem-bag="${idx}" style="border:none;background:none;color:var(--vermilion);font-weight:800;font-size:12px;cursor:pointer;">${d.bag.remove}</button>
      </div>
    `;
  });

  document.getElementById('bag-count').textContent = count;
  document.getElementById('drawer-count').textContent = count;
  document.getElementById('bag-total').textContent = `$${total.toLocaleString()}`;
  const list = document.getElementById('bag-items');
  if (!state.bag.length) {
    list.innerHTML = `<div style="text-align:center;padding:42px 0;"><strong style="display:block;margin-bottom:6px;">${d.bag.emptyTitle}</strong><span style="font-size:13px;color:var(--muted);">${d.bag.emptySub}</span></div>`;
  } else {
    list.innerHTML = rows.join('');
    list.querySelectorAll('[data-rem-bag]').forEach(b => b.addEventListener('click', () => {
      state.bag.splice(Number(b.dataset.remBag), 1);
      localStorage.setItem('arwisdom_bag', JSON.stringify(state.bag));
      renderBag();
    }));
  }
}

document.querySelectorAll('#lang-switcher button').forEach(btn => {
  btn.addEventListener('click', () => { state.lang = btn.dataset.lang; renderAll(); });
});
document.getElementById('bill-monthly').addEventListener('click', () => { state.billing = 'monthly'; renderPlans(); });
document.getElementById('bill-annual').addEventListener('click', () => { state.billing = 'annual'; renderPlans(); });
document.getElementById('bag-open-btn').addEventListener('click', () => document.getElementById('bag-backdrop').classList.add('open'));
document.getElementById('bag-close-btn').addEventListener('click', () => document.getElementById('bag-backdrop').classList.remove('open'));
document.getElementById('bag-backdrop').addEventListener('click', (e) => {
  if (e.target.id === 'bag-backdrop') document.getElementById('bag-backdrop').classList.remove('open');
});
document.getElementById('brief-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('brief-email').value.trim();
  const submitBtn = document.getElementById('brief-submit-btn');
  const d = t();
  const estimatedTotal = state.bag.reduce((sum, item) => {
    const plan = d.plans.items.find(p => p.id === item.planId);
    if (!plan) return sum;
    return sum + (item.billing === 'annual' ? plan.annual : plan.monthly) * item.qty;
  }, 0);

  submitBtn.disabled = true;
  let refSuffix = '';
  try {
    const res = await fetch('/api/demo-request', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        email,
        lang: state.lang,
        items: state.bag,
        estimatedTotal
      })
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.requestId) refSuffix = ` (${data.requestId})`;
    }
  } catch (_) {
    // Graceful fallback when previewing statically without Wrangler
  } finally {
    submitBtn.disabled = false;
  }

  state.bag = [];
  localStorage.setItem('arwisdom_bag', '[]');
  renderBag();
  e.target.reset();
  document.getElementById('bag-backdrop').classList.remove('open');
  showToast(d.bag.sentToast(email) + refSuffix);
});

renderAll();
