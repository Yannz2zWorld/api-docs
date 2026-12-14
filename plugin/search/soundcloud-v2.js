'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "SoundCloud Search",
  category: "Search",
  path: "/api/search/soundcloud-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for songs and metadata from SoundCloud.",
  parameters: [
    {name: "query",required: true,description: "query"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/soundcloud', 'GET', values, cdn);
  }
};
