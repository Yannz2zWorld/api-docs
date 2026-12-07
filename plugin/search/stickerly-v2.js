'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Sticker.ly Search & Detail",
  category: "Search",
  path: "/api/search/stickerly-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari sticker pack Sticker.ly atau ambil detail sticker pack beserta link gambar sticker (PNG/WebP).",
  parameters: [{"name":"query","required":false,"example":"pentol","description":"Kata kunci pencarian sticker pack (mis. \"pentol\", \"cat\", \"lucu\")"},{"name":"packId","required":false,"example":"46ECRB","description":"ID sticker pack atau share URL (mis. 46ECRB atau https://sticker.ly/s/46ECRB)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/stickerly", 'GET', values, cdn);
  }
};
