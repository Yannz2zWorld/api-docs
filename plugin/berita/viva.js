'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Viva",
  category: "Berita",
  path: "/api/berita/viva",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Berita terbaru Viva.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/news/viva", 'GET', values, cdn);
  }
};
