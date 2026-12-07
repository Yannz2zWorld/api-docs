'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WeTV Channel",
  category: "Streaming",
  path: "/api/streaming/wetv/channel",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar katalog berdasarkan kategori channel WeTV (10259: Serial, 10261: Film, 10262: Anime, 10042: Hiburan, 10379: Gratis)",
  parameters: [{"name":"channel_id","required":false,"example":"10259"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/wetv/channel", 'GET', values, cdn);
  }
};
