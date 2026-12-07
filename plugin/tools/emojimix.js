'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Emoji-Mix',
  category: 'Tools',
  path: '/api/tools/emojimix',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Menggabungkan dua emoji menjadi satu gambar',
  parameters: [{"name": "emoji1", "required": true}, {"name": "emoji2", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/emojimix', 'GET', values, cdn);
  }
};
