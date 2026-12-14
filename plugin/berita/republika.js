'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Republika",
  category: "Berita",
  path: "/api/berita/republika",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Berita terbaru Republika.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/news/republika", 'GET', values, cdn);
  }
};
