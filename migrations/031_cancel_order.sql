-- 031: pesanan bisa dibatalin, dan tiap user cuma boleh punya 1 pesanan yang belum beres.
-- Pesanan terbuka = pending (belum bayar), checking (bukti lagi dicek), rejected (bukti ditolak, boleh kirim ulang).
-- Aman di-run ulang.
ALTER TABLE premium_orders ADD COLUMN IF NOT EXISTS cancelled_at timestamptz;

DO $$
BEGIN
  ALTER TABLE premium_orders DROP CONSTRAINT IF EXISTS premium_orders_status_check;
  ALTER TABLE premium_orders ADD CONSTRAINT premium_orders_status_check
    CHECK (status IN ('pending', 'checking', 'paid', 'rejected', 'expired', 'cancelled'));
END $$;

-- rapihin dulu: yang udah lewat waktu jadi expired
UPDATE premium_orders SET status = 'expired'
 WHERE status IN ('pending', 'rejected') AND expired_at IS NOT NULL AND expired_at <= NOW();

-- kalau user masih punya lebih dari 1 pesanan terbuka, sisain 1 (yang lagi dicek, atau yang paling baru)
UPDATE premium_orders SET status = 'expired'
 WHERE status IN ('pending', 'rejected')
   AND id IN (
     SELECT id FROM (
       SELECT id, row_number() OVER (PARTITION BY user_id ORDER BY (status = 'checking') DESC, created_at DESC) AS open_position
         FROM premium_orders WHERE status IN ('pending', 'checking', 'rejected')
     ) ranked_orders
     WHERE open_position > 1
   );

-- penjaga terakhir di database: 2 request barengan pun nggak bisa bikin 2 pesanan terbuka
CREATE UNIQUE INDEX IF NOT EXISTS premium_orders_one_open_idx
  ON premium_orders (user_id) WHERE status IN ('pending', 'checking', 'rejected');
