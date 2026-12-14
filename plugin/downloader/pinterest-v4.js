'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Pinterest Downloader",
  category: "Downloader",
  path: "/api/download/pinterest-v4",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download original quality images and videos from Pinterest.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/pinterest', 'GET', values, cdn);
  }
};
