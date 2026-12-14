'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Anichin — Schedule",
  category: "Anime",
  path: "/api/anime/anichin/schedule",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch release schedule from Anichin (optional day filter).",
  parameters: [
    {name: "day",required: false,example: "monday",description: "Day of the week to filter schedule (e.g. monday)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/anichin/schedule', 'GET', values, cdn);
  }
};
