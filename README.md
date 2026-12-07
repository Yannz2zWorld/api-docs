# Yannz API

Web API sederhana dengan tampilan grid + brutalism minimalis. Jalan di Vercel, database Neon.

- `/` login (email + sandi, atau Google)
- `/home` profil, pengumuman, kartu IP / lokasi / baterai / koneksi
- `/docs` daftar endpoint, bisa dicoba langsung
- `/premium` beli paket Premium: QRIS otomatis, QRIS manual, GoPay, DANA
- `/panel` Dev Panel (khusus `OWNER_EMAIL`): ringkasan, pengguna (IP, lokasi, baterai, blokir), Premium (paket, tagihan, pemasukan), endpoint, maintenance + pengumuman

## Struktur

```
index.js                 server utama
routes/                  auth.js (email), googleAuth.js, account.js, panel.js, premium.js
services/                user, sandi, kode email, maintenance, endpoint, upload CDN, meldapay, premium, API key
lib/                     db.js, session.js, visitor.js
plugin/                  endpoint (satu file = satu endpoint, lihat plugin/README.md)
views/                   halaman + assets (style.css, common.js, ...)
migrations/              SQL Neon
```

## Deploy (GitHub → Vercel)

1. Jalankan di Neon SQL Editor, berurutan: `migrations/026_rebuild.sql` (kolom info user, kosongkan endpoint lama) lalu `migrations/027_premium.sql` (paket, pesanan, bukti bayar, cara bayar), lalu `migrations/028_freedom_apikey.sql` (rank DEWA jadi FREEDOM, API key bisa ditampilkan lagi).
2. Push ke `main`, Vercel deploy otomatis.
3. Isi Environment Variables sesuai `.env.example`.
4. Domain `apiz2z.web.id`: Vercel → Project → Settings → Domains → Add, lalu ikuti DNS yang diminta.
5. Google Cloud Console → OAuth Client: tambah `https://apiz2z.web.id` (JavaScript origin) dan `https://apiz2z.web.id/auth/google/callback` (Redirect URI).

## Premium

Cara bayar yang muncul ke pembeli cuma yang sudah diisi. Di web tidak ada tulisan nama gateway; namanya "QRIS otomatis".

1. QRIS otomatis (gateway Meldapay): Vercel → Environment Variables `MELDAPAY_API_KEY` dan `MELDAPAY_WEBHOOK_SECRET`. Tes dulu pakai key sandbox `SBX_...`.
   Callback URL di dashboard Meldapay: `https://apiz2z.web.id/webhooks/payment`
2. QRIS manual, GoPay, DANA: Dev Panel → Premium → Cara bayar (isi nomor/nama, upload gambar QRIS).
3. Dev Panel → Premium → tambah paket (nama, harga, durasi).
4. Pembayaran manual: pembeli upload bukti, lalu kamu klik Terima / Tolak di Dev Panel → Premium → Perlu dicek.
5. Endpoint khusus Premium: tambahkan `premium: true` di file plugin. Di Docs, endpoint ini dikunci buat yang belum Premium; buat yang Premium, contoh URL-nya udah otomatis ada `apikey`.

Rank: FREE, PREMIUM, SULTAN, SEPUH, FREEDOM, OWNER. Selain FREE, semua rank dihitung Premium selama masa aktifnya.

QRIS otomatis tetap terdeteksi walau webhook belum diatur: halaman Premium mengecek statusnya tiap 5 detik.

Cek: `https://apiz2z.web.id/health/database` harus `{"database":"connected","schema":"ok"}`.

Versi lama tersimpan di branch `versi-lama`.
