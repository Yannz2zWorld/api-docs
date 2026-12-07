'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Samehadaku Stream',
  category: 'Anime',
  path: '/api/anime/samehadaku/stream',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get streaming links and download options for an episode',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/samehadaku/stream', 'GET', values, cdn);
  }
};
