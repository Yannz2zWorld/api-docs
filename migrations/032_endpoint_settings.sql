-- 032: setelan endpoint dari Dev Panel. Endpoint-nya tetap dari file plugin/, tabel ini cuma nimpa.
-- path = path asli di file plugin. Kolom kosong (NULL) = ikut isi file.
-- required_tier: NULL ikut file, 'FREE' = gratis, atau rank minimal.
-- hidden = nggak muncul di Docs tapi tetap jalan. deleted = mati (bisa dipulihin).
-- Aman di-run ulang.
CREATE TABLE IF NOT EXISTS endpoint_settings (
 path text PRIMARY KEY,
 custom_name text,
 custom_description text,
 custom_category text,
 required_tier text CHECK (required_tier IS NULL OR required_tier IN ('FREE', 'PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM')),
 hidden boolean NOT NULL DEFAULT false,
 deleted boolean NOT NULL DEFAULT false,
 updated_at timestamptz NOT NULL DEFAULT now()
);
