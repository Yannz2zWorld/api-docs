'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Fake Story',
  category: 'Maker',
  path: '/api/maker/fakestory',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat gambar fake Instagram story',
  parameters: [{"name": "username", "required": true}, {"name": "caption", "required": true}, {"name": "avatar", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/fakestory', 'GET', values, cdn);
  }
};
