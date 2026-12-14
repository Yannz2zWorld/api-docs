'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Thrive — Detail",
  category: "Manga",
  path: "/api/manga/thrive/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get manga details, genres, and chapters from thrive.moe",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/thrive/detail', 'GET', values, cdn);
  }
};
