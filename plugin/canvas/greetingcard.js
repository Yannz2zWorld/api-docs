'use strict';
// welcomecard-v1 sampai v10 & goodbyecard-v1 sampai v10, digambar di lib/greetingCard.js.
const { drawGreetingCard, styleNames } = require('../../lib/greetingCard');

const makeEndpoint = (kind, style, version) => ({
  name: `${kind === 'welcome' ? 'Welcome' : 'Goodbye'} Card V${version}`,
  category: 'Canvas',
  path: `/api/canvas/${kind}card-v${version}`,
  method: 'GET',
  premium: false,
  // tiap versi beda gambar, jadi tampil semua di Docs
  standalone: true,
  description: `Kartu ${kind === 'welcome' ? 'selamat datang' : 'perpisahan'} gaya ${style}. Foto boleh kosong.`,
  parameters: [
    { name: 'name', required: true, example: 'Yann', description: 'nama anggota' },
    { name: 'group', required: false, example: 'Yann Community', description: 'nama grup' },
    { name: 'member', required: false, example: '128', description: 'jumlah anggota' },
    { name: 'avatar', required: false, description: 'link foto profil' }
  ],
  async run({ values, cdn }) {
    const cardBuffer = await drawGreetingCard(style, { ...values, kind });
    const uploaded = await cdn.uploadBuffer(cardBuffer, `${kind}card-v${version}.jpg`, 'image/jpeg');
    return { url: uploaded.url };
  }
});

module.exports = ['welcome', 'goodbye'].flatMap((kind) => styleNames.map((style, index) => makeEndpoint(kind, style, index + 1)));
