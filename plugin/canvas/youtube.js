'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'YouTube-Thumbnail',
  category: 'Canvas',
  path: '/api/canvas/youtube',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate YouTube-style thumbnail with cover image, title, and artist',
  parameters: [{"name": "title", "required": true}, {"name": "artist", "required": true}, {"name": "coverurl", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/canvas/youtube', 'GET', values, cdn);
  }
};
