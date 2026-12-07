'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Anichin Search V2",
  category: "Anime",
  path: "/api/anime/anichin/search-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari donghua berdasarkan judul di Anichin",
  parameters: [{"name":"query","required":true,"example":"tales of herding gods"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/anichin/search", 'GET', values, cdn);
  }
};
