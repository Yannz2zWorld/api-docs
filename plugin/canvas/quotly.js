'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Quotly',
  category: 'Canvas',
  path: '/api/canvas/quotly',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat gambar quotly dengan background transparan',
  parameters: [{"name": "text", "required": true}, {"name": "name", "required": true}, {"name": "avatar", "required": true}, {"name": "color", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/canvas/quotly', 'GET', values, cdn);
  }
};
