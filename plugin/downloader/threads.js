'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Threads Post Downloader",
  category: "Downloader",
  path: "/api/download/threads",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download videos and images from Threads (Instagram) posts.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/threads', 'GET', values, cdn);
  }
};
