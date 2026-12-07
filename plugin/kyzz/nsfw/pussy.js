'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Pussy",
  category: "Nsfw",
  path: "/api/nsfw/pussy",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Pussy",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/pussy", 'GET', values, cdn);
  }
};
