'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Orgy",
  category: "Nsfw",
  path: "/api/nsfw/orgy",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Orgy",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/orgy", 'GET', values, cdn);
  }
};
