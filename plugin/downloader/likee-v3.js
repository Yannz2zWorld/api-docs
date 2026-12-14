'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Likee Downloader",
  category: "Downloader",
  path: "/api/download/likee-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download watermark-free videos from Likee.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/likee', 'GET', values, cdn);
  }
};
