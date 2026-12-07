'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Zettai",
  category: "Nsfw",
  path: "/api/nsfw/zettai",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Zettai",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/zettai", 'GET', values, cdn);
  }
};
