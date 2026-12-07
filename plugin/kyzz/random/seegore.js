'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Random Seegore",
  category: "Random",
  path: "/api/random/seegore",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil artikel/video acak dari Seegore",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/random/seegore", 'GET', values, cdn);
  }
};
