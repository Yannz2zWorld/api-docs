'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Thrive — Home",
  category: "Manga",
  path: "/api/manga/thrive/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest manga from thrive.moe",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/thrive/home', 'GET', values, cdn);
  }
};
