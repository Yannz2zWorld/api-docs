'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Playlist',
  category: 'Ephoto',
  path: '/api/ephoto/playlist',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert photo to Spotify playlist style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/playlist', 'GET', values, cdn);
  }
};
