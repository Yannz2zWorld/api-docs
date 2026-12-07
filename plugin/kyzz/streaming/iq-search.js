'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "iQIYI Search",
  category: "Streaming",
  path: "/api/streaming/iq-search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari drama, movie, anime, variety show di iQIYI berdasarkan judul atau keyword",
  parameters: [{"name":"query","required":true,"example":"love"},{"name":"type","required":false,"example":"Drama","description":"pilihan: All, Drama, Movie, Anime, Variety Show, Documentary"},{"name":"limit","required":false,"example":"10"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/iq-search", 'GET', values, cdn);
  }
};
