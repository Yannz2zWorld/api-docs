'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Safelinku Bypass",
  category: "Bypass",
  path: "/api/bypass/safelinku",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Bypass short link dari Safelinku dan seluruh clone-nya (safelinku.com, sfl.gl, clk.ink, linkduit, dll)",
  parameters: [{"name":"url","required":true,"example":"https://sfl.gl/ntCx0RF"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/bypass/safelinku", 'GET', values, cdn);
  }
};
