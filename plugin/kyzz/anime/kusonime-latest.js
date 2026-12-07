'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kusonime Latest",
  category: "Anime",
  path: "/api/anime/kusonime/latest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar rilis anime terbaru dari Kusonime",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/kusonime/latest", 'GET', values, cdn);
  }
};
