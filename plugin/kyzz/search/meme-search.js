'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Meme Search",
  category: "Search",
  path: "/api/search/meme-search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari meme/gif lucu berdasarkan kata kunci",
  parameters: [{"name":"q","required":true,"example":"kucing lucu"},{"name":"limit","required":false,"example":"10"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/meme-search", 'GET', values, cdn);
  }
};
