'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Fake Loby FF',
  category: 'Maker',
  path: '/api/maker/fakelobyff',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate fake Free Fire lobby card with random template',
  parameters: [{"name": "nickname", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/fakelobyff', 'GET', values, cdn);
  }
};
