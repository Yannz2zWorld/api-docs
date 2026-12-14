'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Pndk Bypass",
  category: "Bypass",
  path: "/api/bypass/pndk",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass safelink pndk.to & adtival shortlink.",
  parameters: [
    {name: "url",required: true,description: "pndk.to or adtival shortlink URL to bypass"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/pndk', 'GET', values, cdn);
  }
};
