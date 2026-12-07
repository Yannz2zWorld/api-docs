-- 030: paket permanen, rank permanen user, dan harga paket baru.
-- duration_days kosong (NULL) = permanen.
-- users.permanent_tier = rank permanen. Rank 30 hari yang lebih tinggi tetap kepake sampai habis,
-- abis itu user balik ke rank permanennya. Aman di-run ulang.
ALTER TABLE premium_packages ALTER COLUMN duration_days DROP NOT NULL;
ALTER TABLE premium_orders ALTER COLUMN duration_days DROP NOT NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS permanent_tier text;
-- dipakai buat batas request harian (reset tiap 00.00 WIB)
ALTER TABLE users ADD COLUMN IF NOT EXISTS daily_usage integer NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_usage_reset date NOT NULL DEFAULT (timezone('Asia/Jakarta', now()))::date;

DO $$
BEGIN
  ALTER TABLE premium_packages DROP CONSTRAINT IF EXISTS premium_packages_duration_days_check;
  ALTER TABLE premium_packages ADD CONSTRAINT premium_packages_duration_days_check
    CHECK (duration_days IS NULL OR (duration_days >= 1 AND duration_days <= 3650));
  ALTER TABLE users DROP CONSTRAINT IF EXISTS users_permanent_tier_chk;
  ALTER TABLE users ADD CONSTRAINT users_permanent_tier_chk
    CHECK (permanent_tier IS NULL OR permanent_tier IN ('PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM'));
END $$;

-- rank berbayar tanpa tanggal habis (dikasih manual dulu) dianggap permanen
UPDATE users SET permanent_tier = tier
 WHERE permanent_tier IS NULL AND tier_expires_at IS NULL AND tier IN ('PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM');

-- harga 30 hari yang baru
UPDATE premium_packages SET price = 5000, updated_at = NOW() WHERE name = 'Premium 30 hari' AND tier = 'PREMIUM' AND duration_days = 30;
UPDATE premium_packages SET price = 10000, updated_at = NOW() WHERE name = 'Sultan 30 hari' AND tier = 'SULTAN' AND duration_days = 30;
UPDATE premium_packages SET price = 15000, updated_at = NOW() WHERE name = 'Sepuh 30 hari' AND tier = 'SEPUH' AND duration_days = 30;
UPDATE premium_packages SET price = 20000, updated_at = NOW() WHERE name = 'Freedom 30 hari' AND tier = 'FREEDOM' AND duration_days = 30;

-- paket permanen, cuma kalau belum ada
INSERT INTO premium_packages (name, tier, price, duration_days)
SELECT package_seed.name, package_seed.tier, package_seed.price, NULL
  FROM (VALUES
    ('Premium Permanen', 'PREMIUM', 10000),
    ('Sultan Permanen', 'SULTAN', 20000),
    ('Sepuh Permanen', 'SEPUH', 30000),
    ('Freedom Permanen', 'FREEDOM', 40000)
  ) AS package_seed (name, tier, price)
 WHERE NOT EXISTS (SELECT 1 FROM premium_packages WHERE premium_packages.tier = package_seed.tier AND premium_packages.duration_days IS NULL);
