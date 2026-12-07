'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Search",
  category: "Anime",
  path: "/api/anime/aniwaves/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari anime berdasarkan judul atau kata kunci",
  parameters: [{"name":"keyword","required":true,"example":"naruto"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/search", 'GET', values, cdn);
  }
};
