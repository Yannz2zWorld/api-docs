'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HappyMod Downloader",
  category: "Downloader",
  path: "/api/download/happymod",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download APK dari HappyMod",
  parameters: [{"name":"url","required":true,"example":"https://happy-mod.com/download/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/happymod", 'GET', values, cdn);
  }
};
