'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "KrakenFiles Downloader",
  category: "Downloader",
  path: "/api/download/krakenfiles",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Direct link extractor untuk KrakenFiles",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/krakenfiles", 'GET', values, cdn);
  }
};
