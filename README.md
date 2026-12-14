# Yannz API

Web API buat bot & project. Express di Vercel, database Neon, tampilan grid + brutalism.

| Halaman | Isi |
|---|---|
| `/` | login (email + sandi / Google) |
| `/home` | profil, pengumuman, IP / lokasi / baterai / koneksi, API key |
| `/docs` | daftar endpoint, bisa langsung dicoba |
| `/profile` | ganti nama, API key custom (atau acak), email (pakai kode), sandi |
| `/price` | daftar paket & beli Premium (`/premium` dialihin ke sini): QRIS otomatis, QRIS manual, GoPay, DANA |
| `/panel` | Dev Panel + CS, cuma buat `OWNER_EMAIL`: kelola user (Add plan, cabut, reset jatah, logout paksa, blokir), aktivitas |

## Struktur

```
index.js       server utama
routes/        auth (email), googleAuth, account, panel, premium
services/      user, sandi, kode email, maintenance, endpoint, CDN, gateway QRIS, premium, API key
lib/           db, session, visitor, imageData
plugin/        endpoint, 1 file = 1 endpoint atau array (lihat plugin/README.md)
views/         halaman + assets
migrations/    SQL buat Neon
```

## Deploy

1. Jalanin di Neon SQL Editor, urut: `026_rebuild.sql` → `027_premium.sql` → `028_freedom_apikey.sql` → `029_package_tier.sql` → `030_permanent_benefit.sql` → `031_cancel_order.sql` → `032_endpoint_settings.sql`.
2. Isi env di Vercel, contohnya di `.env.example`.
3. Push ke `main`, Vercel deploy sendiri.
4. Domain `apiz2z.web.id`: Vercel → Settings → Domains.
5. Google Cloud → OAuth Client: origin `https://apiz2z.web.id`, redirect `https://apiz2z.web.id/auth/google/callback`.

Cek: `https://apiz2z.web.id/health/database` harus `{"database":"connected","schema":"ok"}`.

## Premium

Cara bayar cuma muncul kalau udah diisi. Nama gateway nggak pernah tampil di web, cukup "QRIS otomatis".

- **QRIS otomatis** (Meldapay): env `MELDAPAY_API_KEY` + `MELDAPAY_WEBHOOK_SECRET`. Tes pakai key `SBX_...` dulu.
  Callback URL di dashboard Meldapay: `https://apiz2z.web.id/webhooks/payment`.
  Tanpa webhook pun tetap kedeteksi, halaman Premium ngecek tiap 5 detik.
- **QRIS manual, GoPay, DANA**: Dev Panel → Premium → Cara bayar. Pembeli upload bukti, kamu Terima / Tolak di "Perlu dicek".
- **Pesanan**: tiap user cuma boleh punya 1 pesanan yang belum beres (dijaga index unik di database).
  Mau ganti paket, batalin dulu. Maksimal 5 pesanan baru per jam. QRIS yang tetap dibayar abis dibatalin tetap masuk.
  Cek invoice pakai kode pesanan: di halaman Price (punya sendiri) dan Dev Panel → Premium (siapa aja).
- **Paket**: Dev Panel → Premium → Paket Premium. Tiap paket pilih rank-nya (Premium / Kontolodon 🥶 / yare-yare😎),
  berwaktu atau permanen. Paket berwaktu: pembeli atur sendiri jumlah harinya, harga = harga 30 hari × hari ÷ 30,
  dibulatin ke atas per Rp100.
- **Endpoint Premium**: kasih `premium: true` di file plugin. Di Docs otomatis dikunci buat yang belum Premium,
  yang Premium dapet contoh URL lengkap sama `apikey`-nya.

Rank & benefit:

| Rank (kode) | Endpoint | Request / hari | Harga 30 hari | Durasi | Permanen |
|---|---|---|---|---|---|
| Premium (`PREMIUM`) | `premium: true` | 1.000 | Rp5.000 | 7–60 hari | Rp15.000 |
| Kontolodon 🥶 (`SULTAN`) | `premium: true` | 10.000 | Rp10.000 | 7–60 hari | Rp30.000 |
| yare-yare😎 (`FREEDOM`) | semua | tanpa batas | Rp15.000 | 14–60 hari | Rp40.000 |

Rank `SEPUH` udah nggak dijual (paketnya dimatiin), yang udah punya tetap jalan.

Jatah request dihitung buat endpoint Premium, reset 00.00 WIB. Rank permanen disimpan di `users.permanent_tier`;
rank 30 hari yang lebih tinggi kepake dulu sampai habis, abis itu balik ke rank permanennya.

API key: `zeroapikey-` + 15 huruf/angka. Key lama `yannz_live_...` masih jalan.

## CDN

Endpoint bisa upload hasil ke CDN YANN lewat `cdn.uploadBuffer()` / `cdn.uploadFromLink()`.
Butuh env `CDN_BOT_API_KEY` (= `BOT_API_KEY` di `/opt/cdn-gweh/.env`).

---

Versi lama ada di branch `versi-lama`.

## Sumber Endpoint

Endpoint bisa dari file plugin lokal atau proxy ke API luar:

Semua file ada di `plugin/<kategori>/<nama>.js` (misal `plugin/maker/brat.js`, `plugin/nsfw/ass.js`), nggak dipisah per sumber.
Sumbernya ketahuan dari isian `source` di tiap file.

| Sumber | Jumlah | Apikey |
|--------|--------|--------|
| dinonic | 155 | tidak |
| nexray | 188 (yang rusak sudah dihapus) | tidak |
| kyzz | 736 (plan ikut kyzz: premium → Premium, vip → SULTAN) | ya, env `KYZZ_API_KEY` |
| pitucode | 1 | ya, env `PITUCODE_API_KEY` |
| botcahx | 329 (yang lolos uji; botcahx nggak bagi plan per endpoint) | ya, env `BOTCAHX_API_KEY` |
| siputzx | 5 | tidak |
| apicloud | 128 (yang lolos uji; `/premium/*` → Premium) | ya, env `APICLOUD_API_KEY` |
| anabot | 2 | tidak (key gratis bawaan) |
| somerandom | 1 | tidak |
| theresav | 419 (kategori Premium di theresav → Premium) | ya, env `THERESAV_API_KEY` |

Di Docs, endpoint dari luar tampil biasa (asal nggak kelihatan). Di Dev Panel, ada badge sumber dan filter per sumber.
Media hasil dari luar di-upload ulang ke CDN sendiri biar link-nya nggak bocor.
Path kyzz yang bentrok sama endpoint lama dikasih akhiran `-v2`. Nama file yang bentrok juga dikasih akhiran (`chatgpt-v2.js`, `brat-v3.js`).

**Clone**: fitur yang sama dari sumber beda (misal `/api/ai/gemini` & `/api/ai/gemini-v2`) cuma tampil 1 di Docs
(urutan: lokal, dinonic, nexray, kyzz, pitucode, botcahx, siputzx, apicloud, anabot, somerandom, theresav). Kalau yang utama error dari sumbernya, request otomatis dicoba ke clone berikutnya.
Path clone tetap jalan kalau dipanggil langsung. Diatur di `services/endpointService.js`.
Daftar endpoint di Docs dan Panel diurutkan A–Z (kategori, lalu nama).
**Apikey sumber belum premium**: role apikey kyzz & daftar endpoint premium kyzz dicek tiap 30 menit (`lib/kyzzProxy.js`).
Endpoint yang butuh role lebih tinggi disembunyiin dari Docs dan dijawab 503 "lagi nggak tersedia"; begitu apikey kyzz naik, kebuka sendiri.
Di Panel ditandai "Butuh apikey premium di sumber". Error dari sumber dijawab singkat tanpa detail (lihat Kesehatan API).
Fitur sama yang path-nya beda jauh (misal `/api/news/cuaca` kyzz & `/api/information/cuaca` nexray) disatukan lewat `SAME_FEATURE_PATHS`,
jadi saling cadangan. `EXTRA_FALLBACK_PATHS` = cadangan dari fitur lain (YouTube MP4 → AIO nexray → AIO kyzz) kalau semua clone-nya gagal.
Kategori yang mirip digabung lewat `CATEGORY_MERGES` di `services/endpointService.js` (misal Anime Hen → Anime, Ephoto/Textpro/Canvas → Maker).

**Kesehatan API** (Dev Panel → tab "Kesehatan API", `services/healthService.js`, tabel `endpoint_health` dari `migrations/033_endpoint_health.sql`):
- Cek otomatis tiap 00.00 & 12.00 WIB lewat cron Vercel (`crons` di `vercel.json` → `GET /cron/health`, dijaga env `CRON_SECRET`). Per batch maks ~40 detik, sisanya lanjut otomatis.
- Yang dicek: endpoint GET dari lokal, nexray, theresav, pitucode yang parameter wajibnya punya contoh (atau nama umum kayak `text`, `q`, `prompt`). File hasil nggak di-upload ke CDN pas dites.
- kyzz nggak dicek aktif (apikey gratis cuma 100 request/hari), jatahnya ditampilin di tab itu.
- Error dari user asli (selain 400) dicatat buat semua endpoint, termasuk kyzz.
- Tombol "Cek sekarang" buat ngecek manual.
- Error dari sumber (5xx, 401, 403, 408, 429) ke user cuma dijawab 503 "Endpoint ini lagi nggak tersedia. Coba lagi nanti ya." Pesan aslinya cuma ada di Panel. Error 400 & 404 tetap dikasih pesan aslinya.

**Bahasa**: tombol EN / Indo di pojok atas tiap halaman. Teks asli web bahasa Indonesia; terjemahan Inggrisnya
ada di kamus `ENGLISH_TEXTS` dan `ENGLISH_PATTERNS` di `views/assets/common.js`. Pilihan disimpan di browser.
Deskripsi endpoint dan hasil request nggak diterjemahin.
 Parameter yang aslinya upload file diisi link file.

Di Docs tiap endpoint ada contoh cURL, dan hasil Coba yang berisi gambar / video / audio / file langsung ditampilin.
