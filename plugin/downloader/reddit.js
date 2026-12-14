'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Reddit Downloader",
  category: "Downloader",
  path: "/api/download/reddit",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download videos and images from Reddit posts.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/reddit', 'GET', values, cdn);
  }
};
