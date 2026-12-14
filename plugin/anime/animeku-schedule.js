'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Animeku Schedule",
  category: "Anime",
  path: "/api/anime/animeku/schedule",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve anime broadcast schedule (optional filter by day enum in British English).",
  parameters: [
    {name: "day",required: false,example: "Monday",description: "Filter schedule by day enum (Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animeku/schedule', 'GET', values, cdn);
  }
};
