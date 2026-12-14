'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "KomikStation — Read",
  category: "Manga",
  path: "/api/manga/komikstation/read",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch all image URLs from a comic chapter on KomikStation.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikstation/read', 'GET', values, cdn);
  }
};
