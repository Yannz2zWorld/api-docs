'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Vidio Detail",
  category: "Streaming",
  path: "/api/streaming/vidio/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get comprehensive metadata and information of a video from Vidio.com.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/vidio/detail', 'GET', values, cdn);
  }
};
