'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan Jeni",
  category: "Cecan",
  path: "/api/cecan/Jeni",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan Jeni image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/Jeni", 'GET', values, cdn);
  }
};
