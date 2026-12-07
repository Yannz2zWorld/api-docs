-- 028: rank DEWA jadi FREEDOM, dan API key disimpan juga dalam bentuk terenkripsi
-- (AES-256-GCM pakai AUTH_SECRET) supaya bisa ditampilkan lagi di Home dan Docs.
-- Aman dijalankan ulang.

ALTER TABLE api_keys ADD COLUMN IF NOT EXISTS key_encrypted text;

DO $$
BEGIN
  -- users
  ALTER TABLE users DROP CONSTRAINT IF EXISTS users_tier_chk;
  UPDATE users SET tier = 'FREEDOM' WHERE tier = 'DEWA';
  ALTER TABLE users ADD CONSTRAINT users_tier_chk CHECK (tier IN ('FREE', 'PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM', 'OWNER')) NOT VALID;

  -- api_keys.tier (sisa versi lama)
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'api_keys' AND column_name = 'tier') THEN
    ALTER TABLE api_keys DROP CONSTRAINT IF EXISTS api_keys_tier_check;
    UPDATE api_keys SET tier = 'FREEDOM' WHERE tier = 'DEWA';
    ALTER TABLE api_keys ADD CONSTRAINT api_keys_tier_check CHECK (tier IS NULL OR tier IN ('FREE', 'PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM')) NOT VALID;
  END IF;

  -- endpoints.minimum_tier (sisa versi lama)
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'endpoints' AND column_name = 'minimum_tier') THEN
    ALTER TABLE endpoints DROP CONSTRAINT IF EXISTS endpoints_minimum_tier_chk;
    UPDATE endpoints SET minimum_tier = 'FREEDOM' WHERE minimum_tier = 'DEWA';
    ALTER TABLE endpoints ADD CONSTRAINT endpoints_minimum_tier_chk CHECK (minimum_tier IN ('FREE', 'PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM', 'OWNER')) NOT VALID;
  END IF;

  -- orders.tier (tabel pesanan versi lama)
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'orders' AND column_name = 'tier') THEN
    ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_tier_chk;
    UPDATE orders SET tier = 'FREEDOM' WHERE tier = 'DEWA';
    ALTER TABLE orders ADD CONSTRAINT orders_tier_chk CHECK (tier IN ('SULTAN', 'SEPUH', 'FREEDOM')) NOT VALID;
  END IF;
END $$;
