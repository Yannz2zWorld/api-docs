'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Komiku Chapter',
  category: 'Anime',
  path: '/api/anime/komiku/chapter',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get all images from a manga chapter',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/komiku/chapter', 'GET', values, cdn);
  }
};
