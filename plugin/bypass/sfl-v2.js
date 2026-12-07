'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "SFL Bypasser",
  category: "Bypass",
  path: "/api/bypass/sfl-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Bypass shortlink sfl.gl otomatis tanpa iklan dan captcha",
  parameters: [{"name":"url","required":true,"example":"https://sfl.gl/sample-alias","description":"URL shortlink sfl.gl yang ingin di-bypass"}],
  async run({ values, cdn }) {
    return proxyDinonic("/bypass/sfl", 'GET', values, cdn);
  }
};
