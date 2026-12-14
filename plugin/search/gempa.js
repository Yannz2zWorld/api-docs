'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Gempa",
  category: "Search",
  path: "/api/search/gempa",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gempa.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/gempa", 'GET', values, cdn);
  }
};
