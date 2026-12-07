'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Anichin Schedule',
  category: 'Anime',
  path: '/api/anime/anichin/schedule',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get anime release schedule by day',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/anime/anichin/schedule', 'GET', values, cdn);
  }
};
