'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Winbu — Download",
  category: "Anime",
  path: "/api/anime/winbu/download",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch episode download links from Winbu.",
  parameters: [
    {name: "url",required: true,description: "Winbu episode page URL"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/winbu/download', 'GET', values, cdn);
  }
};
