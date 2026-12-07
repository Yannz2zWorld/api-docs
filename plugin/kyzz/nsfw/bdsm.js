'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bdsm",
  category: "Nsfw",
  path: "/api/nsfw/bdsm",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Bdsm",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/bdsm", 'GET', values, cdn);
  }
};
