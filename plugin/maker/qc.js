'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Qc',
  category: 'Maker',
  path: '/api/maker/qc',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat gambar quoted chat',
  parameters: [{"name": "text", "required": true}, {"name": "name", "required": true}, {"name": "avatar", "required": true}, {"name": "color", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/qc', 'GET', values, cdn);
  }
};
