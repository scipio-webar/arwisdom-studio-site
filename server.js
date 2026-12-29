const path = require('path');
const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

// Serve static frontend files from ./public (no-cache for HTML/JS/CSS so updates appear immediately)
app.use(express.static(path.join(__dirname, 'public'), {
  extensions: ['html'],
  setHeaders: (res, filePath) => {
    if (/\.(html|js|css)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    } else {
      res.setHeader('Cache-Control', 'public, max-age=86400');
    }
  }
}));

// Health endpoint
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'arwisdom-studio' });
});

// Direct download routes for English, Traditional Chinese (Bilingual), and Japanese PDF brochures
const BROCHURE_FILES = {
  en: 'ARWISDOM_Studio_Premium_Pamphlet_EN.pdf',
  zh: 'ARWISDOM_Studio_Premium_Pamphlet_EN_ZH.pdf',
  ja: 'ARWISDOM_Studio_Premium_Pamphlet_JA.pdf'
};
app.get('/download/brochure-:lang.pdf', (req, res) => {
  const filename = BROCHURE_FILES[req.params.lang] || BROCHURE_FILES.zh;
  const filePath = path.join(__dirname, 'public', 'assets', filename);
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.download(filePath, filename);
});
app.get('/download/brochure.pdf', (req, res) => {
  const lang = String(req.query.lang || 'zh').toLowerCase();
  const filename = BROCHURE_FILES[lang] || BROCHURE_FILES.zh;
  const filePath = path.join(__dirname, 'public', 'assets', filename);
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.download(filePath, filename);
});

// Direct download routes for Operation Manuals (Creator Basic & Creator Advance / Premium)
const MANUAL_FILES = {
  basic: 'ARWISDOM_Studio_Basic_Operation_Manual.pdf',
  premium: 'ARWISDOM_Studio_Premium_Operation_Manual.pdf'
};
app.get('/download/manual-:tier.pdf', (req, res) => {
  const tier = String(req.params.tier || 'basic').toLowerCase();
  const filename = MANUAL_FILES[tier] || MANUAL_FILES.basic;
  const filePath = path.join(__dirname, 'public', 'assets', filename);
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.download(filePath, filename);
});

// Direct download routes for 16-page A4 Multi-Target + NFC Booklet & 48 Clean Trigger Images ZIP
app.get('/download/booklet.pdf', (_req, res) => {
  const filename = 'ARWISDOM_Studio_Interactive_AR_Booklet_A4_16P.pdf';
  const filePath = path.join(__dirname, 'public', 'assets', filename);
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.download(filePath, filename);
});
app.get('/download/booklet-triggers.zip', (_req, res) => {
  const filename = 'ARWISDOM_Booklet_Trigger_Images.zip';
  const filePath = path.join(__dirname, 'public', 'assets', filename);
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.download(filePath, filename);
});

// SPA / root fallback
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`ARWISDOM Studio running at http://localhost:${PORT}`);
});
