'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Donghub Search",
  category: "Anime",
  path: "/api/anime/donghub/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari donghua di Donghub berdasarkan keyword",
  parameters: [{"name":"query","required":true},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/donghub/search", 'GET', values, cdn);
  }
};
