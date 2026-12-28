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

// Direct download route for the bilingual PDF brochure (forces download on desktop & mobile)
app.get('/download/brochure.pdf', (_req, res) => {
  const filePath = path.join(__dirname, 'public', 'assets', 'ARWISDOM_Studio_Premium_Pamphlet_EN_ZH.pdf');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.download(filePath, 'ARWISDOM_Studio_Premium_Pamphlet_EN_ZH.pdf');
});

// SPA / root fallback
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`ARWISDOM Studio running at http://localhost:${PORT}`);
});
