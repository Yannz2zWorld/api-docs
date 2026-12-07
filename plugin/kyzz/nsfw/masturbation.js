'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Masturbation",
  category: "Nsfw",
  path: "/api/nsfw/masturbation",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Masturbation",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/masturbation", 'GET', values, cdn);
  }
};
