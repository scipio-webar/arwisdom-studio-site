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

    // 5. Video Mapping Studio — List / Save / Delete projects in D1
    if (pathname === '/api/mapping-projects' && request.method === 'GET') {
      if (!env.DB) {
        return json({ ok: false, error: 'D1 binding DB is not configured.' }, 500);
      }
      const ownerId = (url.searchParams.get('ownerId') || '').trim();
      if (!ownerId || ownerId.length > 128) {
        return json({ ok: false, error: 'Valid ownerId is required.' }, 400);
      }
      const { results } = await env.DB.prepare(
        `SELECT id, owner_id, name, lang, project_json, surface_count, created_at, updated_at
         FROM mapping_projects WHERE owner_id = ?1 ORDER BY updated_at DESC LIMIT 50`
      ).bind(ownerId).all();
      return json({ ok: true, projects: results || [] });
    }

    if (pathname === '/api/mapping-projects' && request.method === 'POST') {
      if (!env.DB) {
        return json({ ok: false, error: 'D1 binding DB is not configured.' }, 500);
      }
      try {
        const body = await request.json();
        const ownerId = typeof body?.ownerId === 'string' ? body.ownerId.trim().slice(0, 128) : '';
        const ownerEmail = typeof body?.ownerEmail === 'string' ? body.ownerEmail.trim().slice(0, 200) : '';
        const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 120) : 'Untitled Mapping';
        const lang = ['en', 'zh-Hant', 'ja'].includes(body?.lang) ? body.lang : 'en';
        const projectJson = typeof body?.projectJson === 'string' ? body.projectJson : '';
        const surfaceCount = Number.isFinite(Number(body?.surfaceCount))
          ? Math.max(0, Math.min(200, Math.round(Number(body.surfaceCount))))
          : 0;

        if (!ownerId || !projectJson || projectJson.length > 400000) {
          return json({ ok: false, error: 'Valid ownerId and projectJson are required.' }, 400);
        }

        const id = typeof body?.id === 'string' && /^[A-Za-z0-9_-]{4,64}$/.test(body.id)
          ? body.id
          : `MAP-${generateRequestId().slice(4)}-${Date.now().toString(36)}`;
        const now = new Date().toISOString();

        await env.DB.prepare(
          `INSERT INTO mapping_projects (id, owner_id, owner_email, name, lang, project_json, surface_count, created_at, updated_at)
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?8)
           ON CONFLICT(id) DO UPDATE SET
             name = excluded.name,
             lang = excluded.lang,
             project_json = excluded.project_json,
             surface_count = excluded.surface_count,
             updated_at = excluded.updated_at
           WHERE mapping_projects.owner_id = excluded.owner_id`
        ).bind(id, ownerId, ownerEmail, name || 'Untitled Mapping', lang, projectJson, surfaceCount, now).run();

        return json({ ok: true, id, updatedAt: now }, 201);
      } catch (_err) {
        return json({ ok: false, error: 'Invalid mapping project payload.' }, 400);
      }
    }

    if (pathname.startsWith('/api/mapping-projects/') && request.method === 'DELETE') {
      if (!env.DB) {
        return json({ ok: false, error: 'D1 binding DB is not configured.' }, 500);
      }
      const id = decodeURIComponent(pathname.slice('/api/mapping-projects/'.length));
      const ownerId = (url.searchParams.get('ownerId') || '').trim();
      if (!id || !ownerId) {
        return json({ ok: false, error: 'Project id and ownerId are required.' }, 400);
      }
      await env.DB.prepare('DELETE FROM mapping_projects WHERE id = ?1 AND owner_id = ?2')
        .bind(id, ownerId)
        .run();
      return json({ ok: true, deleted: id });
    }

    // 6. Video Mapping Studio — Upload projection video / stage photo to R2
    if (pathname === '/api/mapping-media' && request.method === 'POST') {
      if (!env.MEDIA_BUCKET) {
        return json({ ok: false, error: 'R2 binding MEDIA_BUCKET is not configured.' }, 500);
      }
      try {
        const form = await request.formData();
        const file = form.get('file');
        const ownerId = String(form.get('ownerId') || 'anon').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64) || 'anon';
        if (!file || typeof file === 'string') {
          return json({ ok: false, error: 'Media file is required.' }, 400);
        }
        const safeName = String(file.name || 'media').replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 80);
        const key = `mapping/${ownerId}/${Date.now()}-${safeName}`;
        await env.MEDIA_BUCKET.put(key, file.stream(), {
          httpMetadata: { contentType: file.type || 'application/octet-stream' }
        });
        return json({ ok: true, key, url: `/media/${encodeURIComponent(key)}` }, 201);
      } catch (_err) {
        return json({ ok: false, error: 'Failed to upload media to R2.' }, 400);
      }
    }

    // 7. Serve static site assets from ./public
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not found', { status: 404 });
  }
};
