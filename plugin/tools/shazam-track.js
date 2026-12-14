'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Shazam Track Details & Lyrics",
  category: "Tools",
  path: "/api/tools/shazam/track",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get comprehensive track metadata, album, release year, and full lyrics by Shazam track key ID.",
  parameters: [
    {name: "id",required: true,description: "Shazam track key ID"},
    {name: "country",required: false,example: "ID",description: "Country enum: ID, US, GB, SG, MY, JP, AU, CA, DE, FR"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/shazam/track', 'GET', values, cdn);
  }
};
