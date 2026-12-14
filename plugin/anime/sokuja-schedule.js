'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Sokuja Schedule",
  category: "Anime",
  path: "/api/anime/sokuja/schedule",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch release schedule from Sokuja.",
  parameters: [
    {name: "day",required: false,example: "senin",description: "Day of the week for release schedule"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/sokuja/schedule', 'GET', values, cdn);
  }
};
