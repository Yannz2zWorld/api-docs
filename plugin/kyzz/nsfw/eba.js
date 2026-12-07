'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Eba",
  category: "Nsfw",
  path: "/api/nsfw/eba",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Eba",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/eba", 'GET', values, cdn);
  }
};
