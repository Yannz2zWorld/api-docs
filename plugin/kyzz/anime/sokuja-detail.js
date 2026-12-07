'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sokuja Anime Detail",
  category: "Anime",
  path: "/api/anime/sokuja/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail sinopsis, informasi, dan episode anime dari Sokuja",
  parameters: [{"name":"slug","required":true,"example":"boruto-naruto-next-generations-subtitle-indonesia"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/sokuja/detail", 'GET', values, cdn);
  }
};
