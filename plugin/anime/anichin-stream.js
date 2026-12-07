'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Anichin Stream',
  category: 'Anime',
  path: '/api/anime/anichin/stream',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get streaming and download links for an episode',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/anichin/stream', 'GET', values, cdn);
  }
};
