'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Inews",
  category: "Berita",
  path: "/api/berita/inews",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Berita terbaru Inews.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/news/inews", 'GET', values, cdn);
  }
};
