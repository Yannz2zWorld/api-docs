'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Antaranews",
  category: "Berita",
  path: "/api/berita/antaranews",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Berita terbaru Antaranews.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/news/antaranews", 'GET', values, cdn);
  }
};
