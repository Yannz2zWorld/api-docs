'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Anichin by Genre',
  category: 'Anime',
  path: '/api/anime/anichin/genre',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get anime list filtered by genre',
  parameters: [{"name": "slug", "required": true}, {"name": "page", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/anime/anichin/genre', 'GET', values, cdn);
  }
};
