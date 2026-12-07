'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan Justinaxie",
  category: "Cecan",
  path: "/api/cecan/Justinaxie",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan Justinaxie image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/Justinaxie", 'GET', values, cdn);
  }
};
