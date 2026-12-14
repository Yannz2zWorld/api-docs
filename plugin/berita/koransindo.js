'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Koransindo",
  category: "Berita",
  path: "/api/berita/koransindo",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Berita terbaru Koransindo.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/news/koransindo", 'GET', values, cdn);
  }
};
