'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komik Bahagia Detail",
  category: "Manga",
  path: "/api/manga/komikbahagia/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch detailed information of a comic title on Komik Bahagia.",
  parameters: [
    {name: "id",required: true,description: "Work or comic identifier"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikbahagia/detail', 'GET', values, cdn);
  }
};
