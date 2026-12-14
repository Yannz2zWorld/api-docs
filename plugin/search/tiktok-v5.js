'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "TikTok Search",
  category: "Search",
  path: "/api/search/tiktok-v5",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search TikTok videos directly using official web cookies without third-party limits.",
  parameters: [
    {name: "q",required: true,description: "TikTok search keyword"},
    {name: "count",required: false,description: "Number of videos to return (default: 12)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/tiktok', 'GET', values, cdn);
  }
};
