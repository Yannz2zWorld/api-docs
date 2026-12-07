'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Emoji-Gif',
  category: 'Tools',
  path: '/api/tools/emojigif',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mengubah emoji menjadi Gif',
  parameters: [{"name": "emoji", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/emojigif', 'GET', values, cdn);
  }
};
