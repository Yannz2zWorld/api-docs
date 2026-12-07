'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kusonime Detail",
  category: "Anime",
  path: "/api/anime/kusonime/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail anime, sinopsis, dan batch download links dari Kusonime",
  parameters: [{"name":"url","required":true,"example":"https://kusonime.com/frieren-s2-batch-subtitle-indonesia/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/kusonime/detail", 'GET', values, cdn);
  }
};
