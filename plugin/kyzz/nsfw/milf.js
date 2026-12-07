'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Milf",
  category: "Nsfw",
  path: "/api/nsfw/milf",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Milf",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/milf", 'GET', values, cdn);
  }
};
