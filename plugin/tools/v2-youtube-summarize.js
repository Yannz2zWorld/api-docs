'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'YouTube Summarize v2',
  category: 'Tools',
  path: '/api/tools/v2/youtube-summarize',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Summarize YouTube videos',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v2/youtube-summarize', 'GET', values, cdn);
  }
};
