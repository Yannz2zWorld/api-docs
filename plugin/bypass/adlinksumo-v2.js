'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "AdLinkSumo Bypasser",
  category: "Bypass",
  path: "/api/bypass/adlinksumo-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Bypass shortlink adlinksumo.com otomatis dengan verifikasi sesi token",
  parameters: [{"name":"url","required":true,"example":"https://adlinksumo.com/sample-slug","description":"URL shortlink AdLinkSumo yang ingin di-bypass"}],
  async run({ values, cdn }) {
    return proxyDinonic("/bypass/adlinksumo", 'GET', values, cdn);
  }
};
