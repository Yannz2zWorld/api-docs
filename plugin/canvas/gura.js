'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Gura',
  category: 'Canvas',
  path: '/api/canvas/gura',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat gambar dengan template Gura',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/canvas/gura', 'GET', values, cdn);
  }
};
