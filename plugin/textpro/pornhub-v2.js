'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Pornhub",
  category: "Textpro",
  path: "/api/textpro/pornhub-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generate logo style PornHub dengan dua teks.",
  parameters: [{"name":"text1","required":true,"example":"Synox","description":"Teks putih di kiri"},{"name":"text2","required":true,"example":"Cloud","description":"Teks hitam di kotak oranye"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/pornhub", 'GET', values, cdn);
  }
};
