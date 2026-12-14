'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Koranfajar",
  category: "Berita",
  path: "/api/berita/koranfajar",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Berita terbaru Koranfajar.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/news/koranfajar", 'GET', values, cdn);
  }
};
