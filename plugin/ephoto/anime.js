'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Anime',
  category: 'Ephoto',
  path: '/api/ephoto/anime',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Change photo to anime style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/anime', 'GET', values, cdn);
  }
};
