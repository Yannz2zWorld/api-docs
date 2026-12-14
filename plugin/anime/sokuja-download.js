'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Sokuja Download",
  category: "Anime",
  path: "/api/anime/sokuja/download",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch episode download & stream links from Sokuja.",
  parameters: [
    {name: "url",required: true,description: "Sokuja episode URL"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/sokuja/download', 'GET', values, cdn);
  }
};
