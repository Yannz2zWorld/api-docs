'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "OUO Bypasser",
  category: "Bypass",
  path: "/api/bypass/ouo-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Bypass shortlink ouo.io / ouo.press (reCAPTCHA v3) lewat mesin Python",
  parameters: [{"name":"url","required":true,"example":"https://ouo.io/xxxxx","description":"URL shortlink ouo.io / ouo.press yang ingin di-bypass"}],
  async run({ values, cdn }) {
    return proxyDinonic("/bypass/ouo", 'GET', values, cdn);
  }
};
