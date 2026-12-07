'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan Rose",
  category: "Cecan",
  path: "/api/cecan/Rose",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan Rose image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/Rose", 'GET', values, cdn);
  }
};
