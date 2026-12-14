'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Tribunnews",
  category: "Berita",
  path: "/api/news/tribun",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest regional and national news from Tribunnews.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/tribun', 'GET', values, cdn);
  }
};
