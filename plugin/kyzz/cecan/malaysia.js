'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan Malaysia",
  category: "Cecan",
  path: "/api/cecan/Malaysia",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan Malaysia image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/Malaysia", 'GET', values, cdn);
  }
};
