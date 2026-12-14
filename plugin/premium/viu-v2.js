'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Viu Premium v2",
  category: "Premium",
  path: "/api/premium/viu-v2",
  method: 'GET',
  premium: true,
  source: 'apicloud',
  description: "Viu Premium v2 (khusus Premium).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyApicloud("/premium/viuv2", 'GET', values, cdn);
  }
};
