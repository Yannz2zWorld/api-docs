'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Meme Drake",
  category: "Meme",
  path: "/api/meme/meme-drake",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generate meme Drake Hotline Bling. teks1 = teks ditolak (atas), teks2 = teks diterima (bawah)",
  parameters: [{"name":"teks1","required":true,"example":"Belajar"},{"name":"teks2","required":true,"example":"Rebahan"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/meme/meme-drake", 'GET', values, cdn);
  }
};
