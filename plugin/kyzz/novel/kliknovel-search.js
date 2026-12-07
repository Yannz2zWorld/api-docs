'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kliknovel Search",
  category: "Novel",
  path: "/api/novel/kliknovel/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari novel dan cerita terjemahan di Kliknovel berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"dracula"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/kliknovel/search", 'GET', values, cdn);
  }
};
