'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Femdom",
  category: "Nsfw",
  path: "/api/nsfw/femdom",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Femdom",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/femdom", 'GET', values, cdn);
  }
};
