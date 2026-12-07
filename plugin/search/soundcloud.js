'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'SoundCloud',
  category: 'Search',
  path: '/api/search/soundcloud',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mencari lagu di SoundCloud',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/soundcloud', 'GET', values, cdn);
  }
};
