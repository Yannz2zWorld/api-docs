'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan Korea",
  category: "Cecan",
  path: "/api/cecan/Korea",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan Korea image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/Korea", 'GET', values, cdn);
  }
};
