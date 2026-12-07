'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Fake Loby MLBB',
  category: 'Maker',
  path: '/api/maker/fakelobyml',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Create Mobile Legends lobby',
  parameters: [{"name": "avatar", "required": true}, {"name": "nickname", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/fakelobyml', 'GET', values, cdn);
  }
};
