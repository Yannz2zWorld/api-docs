'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DramaBox Detail",
  category: "Streaming",
  path: "/api/streaming/dramabox/detail-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve detailed drama metadata, synopsis, cover artwork, and full episode listings with unlock status.",
  parameters: [
    {name: "bookId",required: true,description: "DramaBox drama ID (e.g. 42000030304) or share link"},
    {name: "lang",required: false,description: "Content language code (default: en)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/dramabox/detail', 'GET', values, cdn);
  }
};
