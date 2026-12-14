'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "X (Twitter) Downloader",
  category: "Downloader",
  path: "/api/download/twitter",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download videos and images with metadata from X/Twitter posts.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/twitter', 'GET', values, cdn);
  }
};
