'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Smeme',
  category: 'Maker',
  path: '/api/maker/smeme',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat meme dengan teks atas dan bawah',
  parameters: [{"name": "text_atas", "required": true}, {"name": "text_bawah", "required": true}, {"name": "background", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/smeme', 'GET', values, cdn);
  }
};
