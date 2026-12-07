'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NPM Download",
  category: "Downloader",
  path: "/api/download/npm",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Unduh tarball package dari NPM registry",
  parameters: [{"name":"package","required":false,"example":"express"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/npm", 'GET', values, cdn);
  }
};
