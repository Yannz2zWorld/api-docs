'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Perplexity Web AI Search V2",
  category: "Ai",
  path: "/api/ai/perplexity-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Pencarian AI bertenaga web search real-time beserta kutipan link sumber referensi (Perplexity style)",
  parameters: [{"name":"prompt","required":true,"example":"berita gempa bumi terbaru di indonesia"},{"name":"query","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/perplexity", 'GET', values, cdn);
  }
};
