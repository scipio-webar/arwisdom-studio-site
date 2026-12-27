/**
 * ARWISDOM Studio Premium — Cloudflare Worker (madmadman.com)
 *
 * Isolated from link.madmadman.com and ar.madmadman.com.
 * Handles:
 *  - GET  /api/health        -> Verify Worker, D1, and R2 bindings
 *  - POST /api/demo-request  -> Persist Studio Bag demo/quote requests into D1
 *  - GET  /api/assets        -> List WebAR asset metadata from D1
 *  - GET  /media/:key        -> Stream WebAR 3D models (.glb/.usdz), videos, and images from R2 with CORS
 *  - Everything else         -> Serve static frontend from env.ASSETS
 */

const JSON_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store'
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

function generateRequestId() {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  return `ARW-${hex}`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    // 1. Health check
    if (pathname === '/api/health' && request.method === 'GET') {
      return json({
        ok: true,
        service: 'arwisdom-studio-site',
        bindings: {
          d1: Boolean(env.DB),
          r2: Boolean(env.MEDIA_BUCKET),
          assets: Boolean(env.ASSETS)
        }
      });
    }

    // 2. Save Studio Bag demo / quote request into D1
    if (pathname === '/api/demo-request' && request.method === 'POST') {
      try {
        const body = await request.json();
        const email = typeof body?.email === 'string' ? body.email.trim() : '';
        const lang = ['en', 'zh-Hant', 'ja'].includes(body?.lang) ? body.lang : 'en';
        const items = Array.isArray(body?.items) ? body.items : [];
        const estimatedTotal = Number.isFinite(Number(body?.estimatedTotal))
          ? Math.max(0, Number(body.estimatedTotal))
          : 0;

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return json({ ok: false, error: 'Valid email is required.' }, 400);
        }

        const id = generateRequestId();
        const userAgent = request.headers.get('user-agent') || '';

        if (!env.DB) {
          return json({ ok: false, error: 'D1 binding DB is not configured.' }, 500);
        }

        await env.DB.prepare(
          `INSERT INTO demo_requests (id, email, lang, items_json, estimated_total, user_agent)
           VALUES (?1, ?2, ?3, ?4, ?5, ?6)`
        )
          .bind(id, email, lang, JSON.stringify(items), estimatedTotal, userAgent.slice(0, 250))
          .run();

        return json({ ok: true, requestId: id }, 201);
      } catch (err) {
        return json({ ok: false, error: 'Invalid request payload.' }, 400);
      }
    }

    // 3. List WebAR asset catalog from D1
    if (pathname === '/api/assets' && request.method === 'GET') {
      if (!env.DB) {
        return json({ ok: false, error: 'D1 binding DB is not configured.' }, 500);
      }
      const category = url.searchParams.get('category');
      const query = category
        ? env.DB.prepare('SELECT * FROM webar_assets WHERE category = ?1 ORDER BY created_at DESC').bind(category)
        : env.DB.prepare('SELECT * FROM webar_assets ORDER BY created_at DESC');

      const { results } = await query.all();
      const assets = (results || []).map((row) => ({
        ...row,
        url: `/media/${encodeURIComponent(row.r2_key)}`
      }));
      return json({ ok: true, assets });
    }

    // 4. Stream WebAR media (.glb, .usdz, video, image targets) from R2 with CORS
    if (pathname.startsWith('/media/') && (request.method === 'GET' || request.method === 'HEAD')) {
      if (!env.MEDIA_BUCKET) {
        return new Response('R2 binding MEDIA_BUCKET is not configured.', { status: 500 });
      }
      const key = decodeURIComponent(pathname.slice('/media/'.length));
      if (!key || key.includes('..')) {
        return new Response('Invalid media key.', { status: 400 });
      }

      const object = await env.MEDIA_BUCKET.get(key);
      if (!object) {
        return new Response('Media asset not found.', { status: 404 });
      }

      const headers = new Headers();
      object.writeHttpMetadata(headers);
      headers.set('etag', object.httpEtag);
      headers.set('access-control-allow-origin', '*');
      headers.set('cache-control', 'public, max-age=31536000, immutable');

      return new Response(request.method === 'HEAD' ? null : object.body, { headers });
    }

    // 5. Serve static site assets from ./public
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not found', { status: 404 });
  }
};
