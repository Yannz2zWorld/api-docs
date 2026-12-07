'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Gangbang",
  category: "Nsfw",
  path: "/api/nsfw/gangbang",
  method: 'GET',
  premium: true,
  source: 'kyzz',
  description: "Random nsfw Gangbang",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/gangbang", 'GET', values, cdn);
  }
};
