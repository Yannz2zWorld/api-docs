'use strict';
const { proxyPitucodeForm } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'Remove Clothes AI',
  category: 'AI Image',
  path: '/api/ai-image/remove-clothes',
  method: 'GET',
  premium: true,
  source: 'pitucode',
  description: 'Remove clothes dari gambar menggunakan AI (VIP only).',
  parameters: [
    { name: 'url', required: true, description: 'URL gambar', example: 'https://example.com/photo.jpg' },
  ],
  async run({ values }) {
    const imageResponse = await fetch(values.url, { signal: AbortSignal.timeout(15000) });
    if (!imageResponse.ok) {
      const err = new Error('Gagal download gambar.');
      err.statusCode = 400;
      err.publicMessage = 'Gagal download gambar dari URL yang dikasih.';
      throw err;
    }
    const imageBuffer = Buffer.from(await imageResponse.arrayBuffer());
    const contentType = imageResponse.headers.get('content-type') || 'image/jpeg';
    const ext = contentType.includes('png') ? '.png' : '.jpg';

    const formData = new FormData();
    formData.set('image', new Blob([imageBuffer], { type: contentType }), 'image' + ext);

    return proxyPitucodeForm('/remove-clothes-ai', formData);
  },
};
