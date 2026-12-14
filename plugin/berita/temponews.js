'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Temponews",
  category: "Berita",
  path: "/api/berita/temponews",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Berita terbaru Temponews.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/news/temponews", 'GET', values, cdn);
  }
};
