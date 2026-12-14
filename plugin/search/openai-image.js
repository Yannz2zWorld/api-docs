'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Openai Image",
  category: "Search",
  path: "/api/search/openai-image",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Openai Image: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/openai-image", 'GET', values, cdn);
  }
};
