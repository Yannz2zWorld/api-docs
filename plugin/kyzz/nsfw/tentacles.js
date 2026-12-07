'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Tentacles",
  category: "Nsfw",
  path: "/api/nsfw/tentacles",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Tentacles",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/tentacles", 'GET', values, cdn);
  }
};
