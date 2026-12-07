'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Music Card',
  category: 'Canvas',
  path: '/api/canvas/musiccard',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate a music card with song title, artist name, and user image',
  parameters: [{"name": "judul", "required": true}, {"name": "nama", "required": true}, {"name": "image_url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/canvas/musiccard', 'GET', values, cdn);
  }
};
