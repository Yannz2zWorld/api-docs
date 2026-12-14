'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "TPI / Token Base64 Bypass",
  category: "Bypass",
  path: "/api/bypass/tpi",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass shortlinks using Base64 token inputs (tpi.js).",
  parameters: [
    {name: "url",required: true,description: "Shortlink URL to bypass"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/tpi', 'GET', values, cdn);
  }
};
