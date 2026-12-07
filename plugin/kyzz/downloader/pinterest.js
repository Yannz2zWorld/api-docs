'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Pinterest Downloader",
  category: "Downloader",
  path: "/api/download/pinterest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil data dan link media dari URL Pinterest / pin.it",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/pinterest", 'GET', values, cdn);
  }
};
