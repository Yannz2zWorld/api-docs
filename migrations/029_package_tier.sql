-- 029: tiap paket punya rank sendiri (PREMIUM / SULTAN / SEPUH / FREEDOM).
-- Pesanan nyimpen rank-nya juga, biar kalau paket diedit pesanan lama nggak ikut berubah.
-- Paket & pesanan lama otomatis PREMIUM. Aman di-run ulang.
ALTER TABLE premium_packages ADD COLUMN IF NOT EXISTS tier text NOT NULL DEFAULT 'PREMIUM';
ALTER TABLE premium_orders ADD COLUMN IF NOT EXISTS tier text NOT NULL DEFAULT 'PREMIUM';

DO $$
BEGIN
  ALTER TABLE premium_packages DROP CONSTRAINT IF EXISTS premium_packages_tier_chk;
  ALTER TABLE premium_packages ADD CONSTRAINT premium_packages_tier_chk CHECK (tier IN ('PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM'));
  ALTER TABLE premium_orders DROP CONSTRAINT IF EXISTS premium_orders_tier_chk;
  ALTER TABLE premium_orders ADD CONSTRAINT premium_orders_tier_chk CHECK (tier IN ('PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM'));
END $$;

-- Paket awal, cuma kalau tabelnya masih kosong. Harga & durasi bisa diubah di Dev Panel.
INSERT INTO premium_packages (name, tier, price, duration_days)
SELECT package_seed.name, package_seed.tier, package_seed.price, package_seed.duration_days
  FROM (VALUES
    ('Premium 30 hari', 'PREMIUM', 10000, 30),
    ('Sultan 30 hari', 'SULTAN', 25000, 30),
    ('Sepuh 30 hari', 'SEPUH', 50000, 30),
    ('Freedom 30 hari', 'FREEDOM', 100000, 30)
  ) AS package_seed (name, tier, price, duration_days)
 WHERE NOT EXISTS (SELECT 1 FROM premium_packages);
