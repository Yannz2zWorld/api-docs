'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Indozone",
  category: "Berita",
  path: "/api/berita/indozone",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Berita terbaru Indozone.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/news/Indozone", 'GET', values, cdn);
  }
};
