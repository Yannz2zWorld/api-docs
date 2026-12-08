-- 034: API key buatan dev (Dev Panel -> API Key).
-- Kolom yang dipakai (tier, expires_at, issued_by) dan tabel key_quota_counters udah ada dari 009.
-- Di sini cuma batas rank api_keys.tier disamain sama rank paket sekarang (PREMIUM, SULTAN, SEPUH, FREEDOM).
-- Nggak ada data yang diubah. Aman di-run ulang.
DO $$
BEGIN
  ALTER TABLE api_keys DROP CONSTRAINT IF EXISTS api_keys_tier_check;
  ALTER TABLE api_keys ADD CONSTRAINT api_keys_tier_check
    CHECK (tier IS NULL OR tier IN ('FREE', 'PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM')) NOT VALID;
END $$;

CREATE INDEX IF NOT EXISTS api_keys_issued_by_idx ON api_keys(issued_by) WHERE issued_by IS NOT NULL;
