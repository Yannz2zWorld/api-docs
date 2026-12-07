'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cuckold",
  category: "Nsfw",
  path: "/api/nsfw/cuckold",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Cuckold",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/cuckold", 'GET', values, cdn);
  }
};
