'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Prompt Search",
  category: "Search",
  path: "/api/search/prompt-search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari prompt AI (image generation) di PromptHero berdasarkan keyword",
  parameters: [{"name":"q","required":true,"example":"star"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/prompt-search", 'GET', values, cdn);
  }
};
