'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "GitHub Downloader",
  category: "Downloader",
  path: "/api/download/github",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download source code repo GitHub dalam bentuk .zip (setara git clone), bisa pilih branch/tag/commit lewat ref",
  parameters: [{"name":"repo","required":true,"example":"vercel/next.js"},{"name":"ref","required":false,"example":"main"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/github", 'GET', values, cdn);
  }
};
