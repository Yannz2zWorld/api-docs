'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AniBatch — Detail",
  category: "Anime",
  path: "/api/anime/anibatch/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve complete anime metadata, overview, and information from AniBatch.",
  parameters: [
    {name: "slug",required: true,description: "Anime slug identifier or play URL"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/anibatch/detail', 'GET', values, cdn);
  }
};
