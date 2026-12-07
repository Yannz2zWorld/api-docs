'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MangaTown Search",
  category: "Manga",
  path: "/api/manga/mangatown/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari manga bahasa Inggris berdasarkan query di MangaTown",
  parameters: [{"name":"query","required":true,"example":"beloved"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangatown/search", 'GET', values, cdn);
  }
};
