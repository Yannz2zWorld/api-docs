'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Lyrics Search",
  category: "Search",
  path: "/api/search/lirik",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari lirik lagu via LRCLIB",
  parameters: [{"name":"query","required":true,"example":"senorita"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/lirik", 'GET', values, cdn);
  }
};
