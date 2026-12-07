'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan Ryujin",
  category: "Cecan",
  path: "/api/cecan/Ryujin",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan Ryujin image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/Ryujin", 'GET', values, cdn);
  }
};
