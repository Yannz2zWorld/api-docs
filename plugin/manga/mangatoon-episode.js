'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaToon — Episode / Read",
  category: "Manga",
  path: "/api/manga/mangatoon/episode",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch all episode page images from MangaToon.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangatoon/episode', 'GET', values, cdn);
  }
};
