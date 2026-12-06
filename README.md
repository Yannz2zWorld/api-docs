# Yannz API

Web API sederhana dengan tampilan grid + brutalism minimalis. Jalan di Vercel, database Neon.

- `/` login (email + sandi, atau Google)
- `/home` profil, pengumuman, kartu IP / lokasi / baterai / koneksi
- `/docs` daftar endpoint, bisa dicoba langsung
- `/premium` beli paket Premium lewat QRIS Meldapay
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

1. Jalankan di Neon SQL Editor, berurutan: `migrations/026_rebuild.sql` (kolom info user, kosongkan endpoint lama) lalu `migrations/027_premium_meldapay.sql` (paket dan tagihan Premium).
2. Push ke `main`, Vercel deploy otomatis.
3. Isi Environment Variables sesuai `.env.example`.
4. Domain `apiz2z.web.id`: Vercel → Project → Settings → Domains → Add, lalu ikuti DNS yang diminta.
5. Google Cloud Console → OAuth Client: tambah `https://apiz2z.web.id` (JavaScript origin) dan `https://apiz2z.web.id/auth/google/callback` (Redirect URI).

## Premium (Meldapay)

1. Vercel → Environment Variables: `MELDAPAY_API_KEY` dan `MELDAPAY_WEBHOOK_SECRET` (dari menu Profil Meldapay). Tes dulu pakai key sandbox `SBX_...`.
2. Meldapay → Profil → Callback URL: `https://apiz2z.web.id/webhooks/meldapay`
3. Dev Panel → Premium → tambah paket (nama, harga, durasi).
4. Endpoint khusus Premium: tambahkan `premium: true` di file plugin. User memanggilnya dengan `?apikey=KEY` (dibuat di Home).

Tanpa webhook pun pembayaran tetap terdeteksi: halaman Premium mengecek status ke Meldapay tiap 5 detik.

Cek: `https://apiz2z.web.id/health/database` harus `{"database":"connected","schema":"ok"}`.

Versi lama tersimpan di branch `versi-lama`.
