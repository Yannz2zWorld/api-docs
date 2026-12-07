'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan Thailand",
  category: "Cecan",
  path: "/api/cecan/Thailand",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan Thailand image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/Thailand", 'GET', values, cdn);
  }
};
