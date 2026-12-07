'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Keikomik List",
  category: "Manga",
  path: "/api/manga/keikomik/list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar komik dengan pagination dan filter tipe (Manga/Manhwa/Manhua)",
  parameters: [{"name":"page","required":false,"example":"1"},{"name":"type","required":false,"description":"pilihan: Manga, Manhwa, Manhua"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/keikomik/list", 'GET', values, cdn);
  }
};
