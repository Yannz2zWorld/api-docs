'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "DaFontStyle Search",
  category: "Search",
  path: "/api/search/font-search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Search font di DaFontStyle + Direct Download Link",
  parameters: [{"name":"query","required":true,"example":"Roboto"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/font-search", 'GET', values, cdn);
  }
};
