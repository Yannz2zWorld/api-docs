'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan Indonesia",
  category: "Cecan",
  path: "/api/cecan/Indonesia",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan Indonesia image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/Indonesia", 'GET', values, cdn);
  }
};
