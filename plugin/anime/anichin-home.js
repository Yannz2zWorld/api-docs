'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Anichin Home',
  category: 'Anime',
  path: '/api/anime/anichin/home',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get featured slider, popular today, latest releases, and ongoing sidebar from Anichin',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/anime/anichin/home', 'GET', values, cdn);
  }
};
