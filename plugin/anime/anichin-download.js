'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Anichin — Download",
  category: "Anime",
  path: "/api/anime/anichin/download",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch download links for an episode from Anichin.",
  parameters: [
    {name: "url",required: true,description: "Anichin episode page URL"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/anichin/download', 'GET', values, cdn);
  }
};
