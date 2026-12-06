-- Premium: paket, pesanan, bukti bayar, dan cara bayar (QRIS otomatis, QRIS manual, GoPay, DANA).
-- Aman di-run ulang, tidak menghapus data.
ALTER TABLE users ADD COLUMN IF NOT EXISTS tier_expires_at timestamptz;

CREATE TABLE IF NOT EXISTS premium_packages (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL,
 price integer NOT NULL CHECK (price >= 1000 AND price <= 10000000),
 duration_days integer NOT NULL CHECK (duration_days >= 1 AND duration_days <= 3650),
 active boolean NOT NULL DEFAULT true,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);

-- Satu baris = satu pesanan Premium.
-- status: pending (belum bayar) -> checking (bukti dikirim, tunggu dicek) -> paid / rejected; atau expired.
CREATE TABLE IF NOT EXISTS premium_orders (
 id text PRIMARY KEY,
 user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 package_id uuid REFERENCES premium_packages(id) ON DELETE SET NULL,
 package_name text NOT NULL,
 duration_days integer NOT NULL,
 method text NOT NULL CHECK (method IN ('qris_auto', 'qris_manual', 'gopay', 'dana')),
 amount integer NOT NULL,
 fee integer NOT NULL DEFAULT 0,
 total integer NOT NULL,
 net_amount integer,
 gateway_invoice_id text UNIQUE,
 qr_string text,
 status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'checking', 'paid', 'rejected', 'expired')),
 reject_reason text,
 reviewed_by uuid REFERENCES users(id) ON DELETE SET NULL,
 expired_at timestamptz,
 paid_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS premium_orders_user_idx ON premium_orders(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS premium_orders_status_idx ON premium_orders(status, created_at DESC);

-- Bukti bayar (pembayaran manual). Browser mengecilkan gambar dulu; maksimal 1 MB.
CREATE TABLE IF NOT EXISTS premium_order_proofs (
 order_id text PRIMARY KEY REFERENCES premium_orders(id) ON DELETE CASCADE,
 mime text NOT NULL CHECK (mime IN ('image/jpeg', 'image/png', 'image/webp')),
 size_bytes integer NOT NULL CHECK (size_bytes > 0 AND size_bytes <= 1048576),
 data bytea NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);

-- Gambar yang diatur developer (gambar QRIS manual).
CREATE TABLE IF NOT EXISTS site_images (
 name text PRIMARY KEY,
 mime text NOT NULL CHECK (mime IN ('image/jpeg', 'image/png', 'image/webp')),
 size_bytes integer NOT NULL CHECK (size_bytes > 0 AND size_bytes <= 1048576),
 data bytea NOT NULL,
 updated_at timestamptz NOT NULL DEFAULT now()
);

-- Nomor GoPay / DANA tujuan transfer.
ALTER TABLE server_settings ADD COLUMN IF NOT EXISTS payment_gopay_number text;
ALTER TABLE server_settings ADD COLUMN IF NOT EXISTS payment_gopay_name text;
ALTER TABLE server_settings ADD COLUMN IF NOT EXISTS payment_dana_number text;
ALTER TABLE server_settings ADD COLUMN IF NOT EXISTS payment_dana_name text;

-- Tier baru "PREMIUM" (tier lama SULTAN/SEPUH/DEWA tetap sah dan dihitung Premium sampai habis).
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'users_tier_chk' AND conrelid = 'users'::regclass) THEN
    ALTER TABLE users DROP CONSTRAINT users_tier_chk;
  END IF;
  ALTER TABLE users ADD CONSTRAINT users_tier_chk CHECK (tier IN ('FREE', 'PREMIUM', 'SULTAN', 'SEPUH', 'DEWA', 'OWNER')) NOT VALID;
END $$;
