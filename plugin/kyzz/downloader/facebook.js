'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Facebook Downloader",
  category: "Downloader",
  path: "/api/download/facebook",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download video Facebook (berbagai kualitas) dari url share/watch",
  parameters: [{"name":"url","required":true,"example":"https://www.facebook.com/share/r/1Be7n8L1MV/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/facebook", 'GET', values, cdn);
  }
};
