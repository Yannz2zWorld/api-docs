'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Welcome-Leave v1',
  category: 'Canvas',
  path: '/api/canvas/v1/welcomeleave',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Buat gambar welcome atau leave menggunakan canvas v1',
  parameters: [{"name": "title", "required": true}, {"name": "description", "required": true}, {"name": "avatar", "required": true}, {"name": "background", "required": true}, {"name": "color", "required": true}, {"name": "cardstroke", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/canvas/v1/welcomeleave', 'GET', values, cdn);
  }
};
