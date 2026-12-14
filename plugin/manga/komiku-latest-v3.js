'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komiku — Latest",
  category: "Manga",
  path: "/api/manga/komiku/latest-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest updated manga releases from Komiku.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komiku/latest', 'GET', values, cdn);
  }
};
