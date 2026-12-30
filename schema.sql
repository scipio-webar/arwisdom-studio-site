-- Dedicated D1 schema for ARWISDOM Studio Premium (madmadman.com)
-- Safe and idempotent: only creates tables inside arwisdom-studio-db.

CREATE TABLE IF NOT EXISTS demo_requests (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  lang TEXT NOT NULL DEFAULT 'en',
  items_json TEXT NOT NULL,
  estimated_total REAL NOT NULL DEFAULT 0,
  user_agent TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_demo_requests_created_at
  ON demo_requests (created_at DESC);

CREATE TABLE IF NOT EXISTS webar_assets (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title_en TEXT NOT NULL,
  title_zh TEXT,
  title_ja TEXT,
  category TEXT NOT NULL,
  r2_key TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_webar_assets_category
  ON webar_assets (category);

CREATE TABLE IF NOT EXISTS mapping_projects (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL,
  owner_email TEXT,
  name TEXT NOT NULL,
  lang TEXT NOT NULL DEFAULT 'en',
  project_json TEXT NOT NULL,
  surface_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_mapping_projects_owner
  ON mapping_projects (owner_id, updated_at DESC);
