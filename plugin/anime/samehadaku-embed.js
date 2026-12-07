'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Samehadaku Embed URL',
  category: 'Anime',
  path: '/api/anime/samehadaku/embed',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get embed URL for video player',
  parameters: [{"name": "post", "required": true}, {"name": "nume", "required": true}, {"name": "type", "required": true}, {"name": "url", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/samehadaku/embed', 'GET', values, cdn);
  }
};
