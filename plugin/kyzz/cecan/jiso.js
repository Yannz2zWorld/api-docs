'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan Jiso",
  category: "Cecan",
  path: "/api/cecan/Jiso",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan Jiso image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/Jiso", 'GET', values, cdn);
  }
};
