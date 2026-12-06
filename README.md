# Yannz API

Web API sederhana dengan tampilan liquid glass. Jalan di Vercel, database Neon.

- `/` login (email + sandi, atau Google)
- `/home` profil, pengumuman, kartu IP / lokasi / baterai / koneksi
- `/docs` daftar endpoint, bisa dicoba langsung
- `/panel` Dev Panel (khusus `OWNER_EMAIL`): ringkasan, pengguna (IP, lokasi, baterai, blokir), endpoint, maintenance + pengumuman

## Struktur

```
index.js                 server utama
routes/                  auth.js (email), googleAuth.js, account.js, panel.js
services/                user, sandi, kode email, maintenance, endpoint, upload CDN
lib/                     db.js, session.js, visitor.js
plugin/                  endpoint (satu file = satu endpoint, lihat plugin/README.md)
views/                   halaman + assets (style.css, common.js, ...)
migrations/              SQL Neon
```

## Deploy (GitHub → Vercel)

1. Jalankan `migrations/026_rebuild.sql` di Neon SQL Editor (menambah kolom info user dan mengosongkan data endpoint lama).
2. Push ke `main`, Vercel deploy otomatis.
3. Isi Environment Variables sesuai `.env.example`.
4. Domain `apiz2z.web.id`: Vercel → Project → Settings → Domains → Add, lalu ikuti DNS yang diminta.
5. Google Cloud Console → OAuth Client: tambah `https://apiz2z.web.id` (JavaScript origin) dan `https://apiz2z.web.id/auth/google/callback` (Redirect URI).

Cek: `https://apiz2z.web.id/health/database` harus `{"database":"connected","schema":"ok"}`.

Versi lama tersimpan di tag Git `versi-lama`.
