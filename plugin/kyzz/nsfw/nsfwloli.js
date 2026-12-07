'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Nsfwloli",
  category: "Nsfw",
  path: "/api/nsfw/nsfwloli",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Nsfwloli",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/nsfwloli", 'GET', values, cdn);
  }
};
