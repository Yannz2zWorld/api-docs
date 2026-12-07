'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Thighs",
  category: "Nsfw",
  path: "/api/nsfw/thighs",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Thighs",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/thighs", 'GET', values, cdn);
  }
};
