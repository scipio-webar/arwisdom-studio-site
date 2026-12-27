const path = require('path');
const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

// Serve static frontend files from ./public
app.use(express.static(path.join(__dirname, 'public'), {
  extensions: ['html'],
  maxAge: '1h'
}));

// Health endpoint
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'arwisdom-studio' });
});

// SPA / root fallback
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`ARWISDOM Studio running at http://localhost:${PORT}`);
});
