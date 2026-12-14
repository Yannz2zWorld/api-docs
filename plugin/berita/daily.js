'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Daily",
  category: "Berita",
  path: "/api/berita/daily",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Berita terbaru Daily.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/news/daily", 'GET', values, cdn);
  }
};
