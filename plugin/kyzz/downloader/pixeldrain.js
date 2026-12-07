'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Pixeldrain Downloader",
  category: "Downloader",
  path: "/api/download/pixeldrain",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Direct link & info extractor untuk Pixeldrain",
  parameters: [{"name":"url","required":true,"example":"https://pixeldrain.com/u/zvejZ2"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/pixeldrain", 'GET', values, cdn);
  }
};
