'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake Pak Ustadz Meme",
  category: "Canvas",
  path: "/api/canvas/pak-ustadz",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar meme Pak Ustadz dengan pertanyaan/teks custom",
  parameters: [{"name":"text","required":true,"example":"Apa hukumnya menikahi cwek shorthair?"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/pak-ustadz", 'GET', values, cdn);
  }
};
