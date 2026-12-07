'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'YouTube Summarize v1',
  category: 'Tools',
  path: '/api/tools/v1/youtube-summarize',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Summarize YouTube videos',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v1/youtube-summarize', 'GET', values, cdn);
  }
};
