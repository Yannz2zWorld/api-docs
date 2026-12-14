'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komik Bahagia Ranking",
  category: "Manga",
  path: "/api/manga/komikbahagia/ranking",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve ranked and trending comics on Komik Bahagia.",
  parameters: [
    {name: "type",required: false,description: "Ranking catalogue type identifier, defaults to 170"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikbahagia/ranking', 'GET', values, cdn);
  }
};
