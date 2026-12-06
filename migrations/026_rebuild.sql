-- Web API versi baru (bangun ulang).
-- 1. Info terakhir tiap user untuk Dev Panel: IP, lokasi, baterai, terakhir aktif.
-- 2. Semua endpoint lama dihapus dari database (kode endpoint lama sudah dihapus dari repo).
-- Akun, sandi dan login Google tidak disentuh. Aman di-run ulang.
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_seen_at timestamptz;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_ip text;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_country text;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_region text;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_battery_level smallint;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_battery_charging boolean;
ALTER TABLE server_settings ADD COLUMN IF NOT EXISTS maintenance_since timestamptz;
ALTER TABLE server_settings ADD COLUMN IF NOT EXISTS announce_message text;
ALTER TABLE server_settings ADD COLUMN IF NOT EXISTS announce_at timestamptz;

DO $$
DECLARE table_name text;
BEGIN
  FOREACH table_name IN ARRAY ARRAY['endpoint_aliases', 'endpoint_checks', 'endpoint_errors', 'api_usage', 'endpoints'] LOOP
    IF to_regclass(table_name) IS NOT NULL THEN
      EXECUTE format('DELETE FROM %I', table_name);
    END IF;
  END LOOP;
END $$;
