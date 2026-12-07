'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongworld Filter",
  category: "Anime",
  path: "/api/anime/dongworld/filter",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Filter donghua berdasarkan tipe, status, genre, dan halaman",
  parameters: [{"name":"type","required":false},{"name":"status","required":false,"example":"ongoing"},{"name":"genre","required":false},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongworld/filter", 'GET', values, cdn);
  }
};
