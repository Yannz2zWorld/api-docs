'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Fake Threads',
  category: 'Maker',
  path: '/api/maker/fakethreads',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate fake Threads',
  parameters: [{"name": "username", "required": true}, {"name": "avatar", "required": true}, {"name": "text", "required": true}, {"name": "likes", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/fakethreads', 'GET', values, cdn);
  }
};
