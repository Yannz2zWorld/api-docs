'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Foggy Glass',
  category: 'Textpro',
  path: '/api/textpro/foggy-glass',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek tulisan tangan di kaca berembun dengan berbagai background',
  parameters: [{"name": "text", "required": true}, {"name": "background", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/foggy-glass', 'GET', values, cdn);
  }
};
