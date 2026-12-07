'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'YouTube Transcribe',
  category: 'Tools',
  path: '/api/tools/yt-transcribe',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Extract transcript/subtitles from YouTube videos',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/yt-transcribe', 'GET', values, cdn);
  }
};
