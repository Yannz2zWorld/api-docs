'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ass",
  category: "Nsfw",
  path: "/api/nsfw/ass",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Ass",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/ass", 'GET', values, cdn);
  }
};
