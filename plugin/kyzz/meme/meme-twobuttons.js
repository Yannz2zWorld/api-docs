'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Meme Two Buttons",
  category: "Meme",
  path: "/api/meme/meme-twobuttons",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generate meme Two Buttons. teks1 = tombol kiri, teks2 = tombol kanan, teks3 = caption bawah",
  parameters: [{"name":"teks1","required":true,"example":"Tidur"},{"name":"teks2","required":true,"example":"Ngoding"},{"name":"teks3","required":true,"example":"Gue pas deadline"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/meme/meme-twobuttons", 'GET', values, cdn);
  }
};
