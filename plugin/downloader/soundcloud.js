'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'SoundCloud',
  category: 'Downloader',
  path: '/api/downloader/soundcloud',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Download audio dari SoundCloud',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/downloader/soundcloud', 'GET', values, cdn);
  }
};
