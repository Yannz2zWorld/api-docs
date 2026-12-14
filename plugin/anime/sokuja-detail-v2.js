'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Sokuja Detail",
  category: "Anime",
  path: "/api/anime/sokuja/detail-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch anime details from Sokuja.",
  parameters: [
    {name: "url",required: true,description: "Sokuja anime URL or slug"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/sokuja/detail', 'GET', values, cdn);
  }
};
