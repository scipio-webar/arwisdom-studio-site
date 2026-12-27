# ARWISDOM Studio Premium (`madmadman.com`) — Cloudflare Workers + D1 + R2

Multilingual (**English / 繁體中文 / 日本語**) WebAR platform showcase and storefront for **ARWISDOM Studio Premium**, deployed on **Cloudflare Workers** with **D1** and **R2**.

## Isolation Guarantee (Safe Alongside Existing Subdomains)
- Uses a dedicated Worker name (`arwisdom-studio-site`).
- `wrangler.jsonc` binds **only** `madmadman.com` and `www.madmadman.com` via `custom_domain: true` — **no wildcard `*.madmadman.com/*` routes**.
- Uses its own D1 database (`arwisdom-studio-db`) and R2 bucket (`arwisdom-studio-media`).
- Existing services on **`link.madmadman.com`** and **`ar.madmadman.com`** remain completely untouched.

## First-Time Deployment Steps

```bash
cd madmadman
npm install
npx wrangler login
```

### 1. Create the dedicated D1 database & apply schema
```bash
npx wrangler d1 create arwisdom-studio-db
```
Copy the returned `database_id` into `wrangler.jsonc`, then initialize the tables:
```bash
npm run db:init:remote
```

### 2. Create the dedicated R2 bucket for WebAR media
```bash
npx wrangler r2 bucket create arwisdom-studio-media
```
Upload `.glb`, `.usdz`, alpha videos, or tracking targets anytime:
```bash
npx wrangler r2 object put arwisdom-studio-media/models/solar-system.glb --file ./solar-system.glb --content-type model/gltf-binary
```
Uploaded files are served with CORS headers at `https://madmadman.com/media/models/solar-system.glb`.

### 3. Test locally & deploy
```bash
npm run db:init:local
npm run dev
# When ready:
npm run deploy
```

## API Endpoints
- `GET /api/health` — Verify Worker, D1, and R2 bindings
- `POST /api/demo-request` — Save Studio Bag demo/quote submissions to D1 (`demo_requests`)
- `GET /api/assets` — List WebAR asset records from D1 (`webar_assets`)
- `GET /media/:key` — Stream 3D models / videos / images from R2 with `Access-Control-Allow-Origin: *`
