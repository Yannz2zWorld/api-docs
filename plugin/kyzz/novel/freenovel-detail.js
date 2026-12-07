'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FreeNovel Detail",
  category: "Novel",
  path: "/api/novel/freenovel/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail lengkap novel FreeNovel (judul, cover, sinopsis, skor, status)",
  parameters: [{"name":"book_id","required":false,"example":"35285074147"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/freenovel/detail", 'GET', values, cdn);
  }
};
