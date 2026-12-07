'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan Vietnam",
  category: "Cecan",
  path: "/api/cecan/Vietnam",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan Vietnam image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/Vietnam", 'GET', values, cdn);
  }
};
