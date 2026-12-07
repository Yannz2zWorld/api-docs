'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Brat Anime',
  category: 'Maker',
  path: '/api/maker/bratanime',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Brat Anime Maker',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/bratanime', 'GET', values, cdn);
  }
};
