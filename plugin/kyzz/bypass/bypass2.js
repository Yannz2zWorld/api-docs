'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bypass Links v2",
  category: "Bypass",
  path: "/api/bypass/bypass2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Bypass 40+ jenis ad-link",
  parameters: [{"name":"url","required":true,"example":"https://linkvertise.com/123456/example"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/bypass/bypass2", 'GET', values, cdn);
  }
};
