'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Neko",
  category: "Nsfw",
  path: "/api/nsfw/neko",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Neko",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/neko", 'GET', values, cdn);
  }
};
