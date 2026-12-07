'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Eporner Search",
  category: "Nsfw",
  path: "/api/nsfw/eporner/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari video di Eporner berdasarkan kata kunci pencarian",
  parameters: [{"name":"query","required":true,"example":"japanese"},{"name":"page","required":false},{"name":"order","required":false,"description":"pilihan: latest, popular, top-rated, longest, top-weekly, top-monthly"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/eporner/search", 'GET', values, cdn);
  }
};
