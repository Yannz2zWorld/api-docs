'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Ustadz Meme',
  category: 'Maker',
  path: '/api/maker/ustadz',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat gambar dengan teks di template ustadz',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/ustadz', 'GET', values, cdn);
  }
};
