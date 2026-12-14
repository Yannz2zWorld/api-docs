'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "C Ai",
  category: "Search",
  path: "/api/search/c-ai",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari C Ai: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "char", required: true, description: "char" },
    { name: "prompt", required: true, description: "Prompt" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/c-ai", 'GET', values, cdn);
  }
};
