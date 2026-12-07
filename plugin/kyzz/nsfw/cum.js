'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cum",
  category: "Nsfw",
  path: "/api/nsfw/cum",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Cum",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/cum", 'GET', values, cdn);
  }
};
