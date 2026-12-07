'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ero",
  category: "Nsfw",
  path: "/api/nsfw/ero",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Ero",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/ero", 'GET', values, cdn);
  }
};
