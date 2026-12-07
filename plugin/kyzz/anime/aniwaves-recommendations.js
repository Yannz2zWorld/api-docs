'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Recommendations",
  category: "Anime",
  path: "/api/anime/aniwaves/recommendations",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan rekomendasi anime terkait berdasarkan anime ID",
  parameters: [{"name":"id","required":true,"example":"76396"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/recommendations", 'GET', values, cdn);
  }
};
