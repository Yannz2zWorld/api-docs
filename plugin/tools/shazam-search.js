'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Shazam Song Search",
  category: "Tools",
  path: "/api/tools/shazam/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search songs, tracks, albums, and previews across Shazam and Apple Music catalog.",
  parameters: [
    {name: "query",required: true,description: "Song title or artist name"},
    {name: "country",required: false,example: "ID",description: "Country enum: ID, US, GB, SG, MY, JP, AU, CA, DE, FR"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/shazam/search', 'GET', values, cdn);
  }
};
