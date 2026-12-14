'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Anichin — Detail",
  category: "Anime",
  path: "/api/anime/anichin/detail-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch detailed anime info along with episode list from Anichin.",
  parameters: [
    {name: "url",required: true,description: "Anichin anime detail page URL"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/anichin/detail', 'GET', values, cdn);
  }
};
