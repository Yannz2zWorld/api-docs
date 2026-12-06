-- Paket Premium dibayar lewat QRIS Meldapay. Aman di-run ulang, tidak menghapus data.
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

CREATE TABLE IF NOT EXISTS meldapay_invoices (
 invoice_id text PRIMARY KEY,
 user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 package_id uuid REFERENCES premium_packages(id) ON DELETE SET NULL,
 package_name text NOT NULL,
 duration_days integer NOT NULL,
 amount integer NOT NULL,
 fee integer NOT NULL DEFAULT 0,
 total integer NOT NULL,
 net_amount integer,
 qr_string text,
 qris_image text,
 payment_link text,
 status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'expired')),
 expired_at timestamptz,
 paid_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS meldapay_invoices_user_idx ON meldapay_invoices(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS meldapay_invoices_created_idx ON meldapay_invoices(created_at DESC);

-- Tier baru "PREMIUM" (tier lama SULTAN/SEPUH/DEWA tetap sah dan dihitung Premium sampai habis).
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'users_tier_chk' AND conrelid = 'users'::regclass) THEN
    ALTER TABLE users DROP CONSTRAINT users_tier_chk;
  END IF;
  ALTER TABLE users ADD CONSTRAINT users_tier_chk CHECK (tier IN ('FREE', 'PREMIUM', 'SULTAN', 'SEPUH', 'DEWA', 'OWNER')) NOT VALID;
END $$;
