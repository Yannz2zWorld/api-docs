'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Foot",
  category: "Nsfw",
  path: "/api/nsfw/foot",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Foot",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/foot", 'GET', values, cdn);
  }
};
