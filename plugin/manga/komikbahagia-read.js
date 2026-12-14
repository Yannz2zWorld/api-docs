'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komik Bahagia Read Chapter",
  category: "Manga",
  path: "/api/manga/komikbahagia/read",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch chapter page image URLs for reading on Komik Bahagia.",
  parameters: [
    {name: "work_id",required: true,description: "Work or comic identifier"},
    {name: "chapter_id",required: true,description: "Chapter identifier"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikbahagia/read', 'GET', values, cdn);
  }
};
