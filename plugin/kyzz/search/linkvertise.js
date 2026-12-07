'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Linkvertise Search",
  category: "Search",
  path: "/api/search/linkvertise",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari link / post dari Linkvertise berdasarkan topik (dengan halaman & limit 10/halaman)",
  parameters: [{"name":"query","required":true,"example":"minecraft"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/linkvertise", 'GET', values, cdn);
  }
};
