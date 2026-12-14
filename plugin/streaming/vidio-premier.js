'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Vidio Premier Episodes",
  category: "Streaming",
  path: "/api/streaming/vidio/premier",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get all seasons, playlists, and episodes list for a series or movie from Vidio.com.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/vidio/premier', 'GET', values, cdn);
  }
};
