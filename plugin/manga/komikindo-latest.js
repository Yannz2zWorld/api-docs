'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komikindo — Latest",
  category: "Manga",
  path: "/api/manga/komikindo/latest",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch the latest manga from komikindo.ch.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikindo/latest', 'GET', values, cdn);
  }
};
