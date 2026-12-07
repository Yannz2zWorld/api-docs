'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Message',
  category: 'Maker',
  path: '/api/maker/msg',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate Windows-style message box image',
  parameters: [{"name": "message", "required": true}, {"name": "title", "required": false}, {"name": "icon", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/msg', 'GET', values, cdn);
  }
};
