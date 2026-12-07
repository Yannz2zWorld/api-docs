'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "CapCut Downloader",
  category: "Downloader",
  path: "/api/download/capcut",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil data dan video template CapCut berdasarkan URL",
  parameters: [{"name":"url","required":true,"example":"https://www.capcut.com/tv2/ZS42qbGY9/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/capcut", 'GET', values, cdn);
  }
};
