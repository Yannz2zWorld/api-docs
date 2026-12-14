'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Sokuja Terbaru",
  category: "Anime",
  path: "/api/anime/sokuja/terbaru",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch latest anime updates from Sokuja.",
  parameters: [
    {name: "page",required: false,description: "Page number for updates (default: 1)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/sokuja/terbaru', 'GET', values, cdn);
  }
};
