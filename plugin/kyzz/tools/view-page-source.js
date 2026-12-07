'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "View Page Source",
  category: "Tools",
  path: "/api/tools/view-page-source",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil HTML source code, metadata, link, dan server info dari sebuah URL",
  parameters: [{"name":"url","required":true,"example":"https://example.com"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/view-page-source", 'GET', values, cdn);
  }
};
