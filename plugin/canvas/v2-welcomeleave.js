'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Welcome-Leave v2',
  category: 'Canvas',
  path: '/api/canvas/v2/welcomeleave',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Buat gambar welcome atau leave menggunakan canvas v2',
  parameters: [{"name": "title", "required": true}, {"name": "description", "required": true}, {"name": "avatar", "required": true}, {"name": "background", "required": true}, {"name": "border", "required": true}, {"name": "avatarborder", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/canvas/v2/welcomeleave', 'GET', values, cdn);
  }
};
