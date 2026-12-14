'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Ambulk",
  category: "Premium",
  path: "/api/premium/ambulk",
  method: 'GET',
  premium: true,
  source: 'apicloud',
  description: "Ambulk (khusus Premium).",
  parameters: [
    { name: "amount", required: true, description: "amount" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/premium/ambulk", 'GET', values, cdn);
  }
};
