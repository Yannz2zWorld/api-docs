'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaToon — Home",
  category: "Manga",
  path: "/api/manga/mangatoon/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Most popular comics/manga from MangaToon.",
  parameters: [
    {name: "page",required: false,description: "page"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangatoon/home', 'GET', values, cdn);
  }
};
