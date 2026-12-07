-- 033: kesehatan endpoint buat Dev Panel (tab "Kesehatan API").
-- 1 baris per path endpoint. Diisi dari cek otomatis tiap 12 jam (checked_*) dan dari error user asli (last_error_*).
-- check_status: 'ok' / 'error' / NULL = belum pernah dites.
-- Aman di-run ulang.
CREATE TABLE IF NOT EXISTS endpoint_health (
 path text PRIMARY KEY,
 check_status text CHECK (check_status IS NULL OR check_status IN ('ok', 'error')),
 check_code integer,
 check_message text,
 check_ms integer,
 checked_at timestamptz,
 last_error_code integer,
 last_error_message text,
 last_error_from text CHECK (last_error_from IS NULL OR last_error_from IN ('cek', 'user')),
 last_error_at timestamptz,
 user_error_count integer NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS endpoint_health_checked_at_idx ON endpoint_health (checked_at NULLS FIRST);
