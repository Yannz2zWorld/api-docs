'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Stickerly Download",
  category: "Downloader",
  path: "/api/download/stickerly",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Sticker pack details and download links from Sticker.ly.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/stickerly', 'GET', values, cdn);
  }
};
