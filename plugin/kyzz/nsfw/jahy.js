'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Jahy",
  category: "Nsfw",
  path: "/api/nsfw/jahy",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Jahy",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/jahy", 'GET', values, cdn);
  }
};
