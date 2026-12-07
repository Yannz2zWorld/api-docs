'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan China",
  category: "Cecan",
  path: "/api/cecan/China",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan China image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/China", 'GET', values, cdn);
  }
};
