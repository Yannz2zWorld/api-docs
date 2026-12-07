'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Anichin Detail',
  category: 'Anime',
  path: '/api/anime/anichin/detail',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get detailed information about an anime including episodes, batch downloads, and metadata',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/anichin/detail', 'GET', values, cdn);
  }
};
