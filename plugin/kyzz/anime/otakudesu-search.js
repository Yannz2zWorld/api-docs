'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Otakudesu Search",
  category: "Anime",
  path: "/api/anime/otakudesu/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari anime di Otakudesu berdasarkan judul",
  parameters: [{"name":"query","required":true,"example":"Naruto"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/otakudesu/search", 'GET', values, cdn);
  }
};
