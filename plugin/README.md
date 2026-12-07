# Endpoint

1 file `.js` di sini = 1 endpoint, atau **array** buat banyak sekaligus (contoh: `nexray.js`).
Abis deploy langsung muncul di Docs & Dev Panel.

```js
// plugin/contoh.js
module.exports = {
  name: 'Contoh',
  category: 'Tools',
  path: '/api/tools/contoh',      // wajib diawali /api/
  method: 'GET',                  // GET / POST
  premium: false,                 // true = PREMIUM ke atas, atau rank minimal: 'SULTAN' / 'SEPUH' / 'FREEDOM'
                                  // (?apikey=... atau header x-api-key, kepotong jatah request harian)
  description: 'Balikin teks yang dikirim.',
  parameters: [
    { name: 'text', required: true, example: 'halo', description: 'teks bebas' }
  ],
  // values = query (GET) atau body JSON (POST)
  // cdn    = upload ke CDN: cdn.uploadBuffer(buffer, namaFile, mime) / cdn.uploadFromLink(link, namaFile)
  async run({ values, request, cdn }) {
    return { text: values.text };
  }
};
```

Hasil `run` otomatis dibungkus: `{ "status": true, "creator": "...", "result": ... }`.

Error yang boleh dilihat user:

```js
throw Object.assign(new Error('link invalid'), { statusCode: 400, publicMessage: 'Link-nya nggak valid.' });
```

Downloader: ambil file-nya, terus `await cdn.uploadFromLink(linkFile, 'video.mp4')` biar link hasilnya dari CDN sendiri.

Dari Dev Panel → Endpoint bisa edit nama / deskripsi / kategori / plan, sembunyiin (hilang dari Docs tapi tetap jalan),
atau hapus (mati, bisa dipulihin). Disimpan di tabel `endpoint_settings`, file di sini nggak berubah.
Mau hapus permanen: hapus file-nya terus push.

## Proxy ke API luar

Endpoint proxy ke api.nexray.eu.cc ada di subfolder per kategori (ai/, maker/, tools/, dll).
Tiap endpoint punya `source: 'nexray'` yang tampil di Dev Panel (tapi nggak di Docs).
Shared proxy helper ada di `lib/nexrayProxy.js`.
Media hasil dari luar di-upload ulang ke CDN sendiri supaya link asalnya nggak bocor.
