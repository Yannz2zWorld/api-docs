'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Random Anime Quotes",
  category: "Random",
  path: "/api/random/quotesanime",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan kutipan anime acak beserta karakter dan gambarnya dari Otakotaku",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/random/quotesanime", 'GET', values, cdn);
  }
};
