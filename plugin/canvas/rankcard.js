'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Rank Card',
  category: 'Canvas',
  path: '/api/canvas/rankcard',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate ranking card image',
  parameters: [{"name": "username", "required": true}, {"name": "avatar", "required": true}, {"name": "currentxp", "required": true}, {"name": "requiredxp", "required": true}, {"name": "status", "required": true}, {"name": "level", "required": true}, {"name": "rank", "required": true}, {"name": "progressbarcolor", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/canvas/rankcard', 'GET', values, cdn);
  }
};
