'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Webnovel Search",
  category: "Novel",
  path: "/api/novel/webnovel/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari novel di Webnovel berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"shadow"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/webnovel/search", 'GET', values, cdn);
  }
};
