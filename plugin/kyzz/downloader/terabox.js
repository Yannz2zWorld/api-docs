'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Terabox Downloader",
  category: "Downloader",
  path: "/api/download/terabox",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download & Stream video Terabox (Anti Limit)",
  parameters: [{"name":"url","required":true,"example":"https://1024terabox.com/s/1k2Qxwebz3yI09kubXBf2xA"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/terabox", 'GET', values, cdn);
  }
};
