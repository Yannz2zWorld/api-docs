'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Winbu — Detail",
  category: "Anime",
  path: "/api/anime/winbu/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch anime details from Winbu.",
  parameters: [
    {name: "url",required: true,description: "Winbu anime detail page URL"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/winbu/detail', 'GET', values, cdn);
  }
};
