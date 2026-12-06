# Endpoint

Satu file `.js` di folder ini = satu endpoint. File baru otomatis muncul di halaman Docs dan Dev Panel setelah deploy.

```js
// plugin/contoh.js
module.exports = {
  name: 'Contoh',
  category: 'Tools',
  path: '/api/tools/contoh',      // wajib diawali /api/
  method: 'GET',                  // GET atau POST
  premium: false,                 // true = khusus user Premium (pakai ?apikey=...)
  description: 'Mengembalikan teks yang dikirim.',
  parameters: [
    { name: 'text', required: true, example: 'halo', description: 'Teks apa saja' }
  ],
  // values: parameter dari query (GET) atau body JSON (POST)
  // cdn: upload ke CDN YANN -> cdn.uploadBuffer(buffer, namaFile, mime) / cdn.uploadFromLink(link, namaFile)
  async run({ values, request, cdn }) {
    return { text: values.text };
  }
};
```

Jawaban otomatis dibungkus: `{ "status": true, "creator": "...", "result": <hasil run> }`.
Untuk error yang boleh dilihat pemanggil: `throw Object.assign(new Error('...'), { statusCode: 400, publicMessage: 'Link tidak valid.' })`.

Downloader: ambil file, lalu `await cdn.uploadFromLink(linkFile, 'video.mp4')` supaya link hasilnya dari CDN sendiri.
