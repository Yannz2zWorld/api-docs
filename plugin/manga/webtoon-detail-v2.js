'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Webtoon Detail",
  category: "Manga",
  path: "/api/manga/webtoon/detail-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil detail webtoon beserta daftar episode. Gunakan cursor dari nextCursor untuk halaman selanjutnya.",
  parameters: [{"name":"url","required":true,"example":"/id/canvas/incandescent-bloom/list?title_no=1142020","description":"URL path detail webtoon"},{"name":"cursor","required":true,"example":"0","description":"Cursor untuk halaman episode berikutnya (opsional)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/komik/webtoon/detail", 'GET', values, cdn);
  }
};
