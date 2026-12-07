'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan Japan",
  category: "Cecan",
  path: "/api/cecan/Japan",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan Japan image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/Japan", 'GET', values, cdn);
  }
};
