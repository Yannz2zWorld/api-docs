'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Panties",
  category: "Nsfw",
  path: "/api/nsfw/panties",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Panties",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/panties", 'GET', values, cdn);
  }
};
