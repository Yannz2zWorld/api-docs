'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WTR-Lab Search",
  category: "Novel",
  path: "/api/novel/wtrlab/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mencari novel berdasarkan kata kunci (keyword)",
  parameters: [{"name":"query","required":true,"example":"wizard"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/wtrlab/search", 'GET', values, cdn);
  }
};
