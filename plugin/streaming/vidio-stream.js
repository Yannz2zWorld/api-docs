'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Vidio Stream",
  category: "Streaming",
  path: "/api/streaming/vidio/stream",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Extract direct HLS (M3U8) streaming links and resolution variants from Vidio.com.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/vidio/stream', 'GET', values, cdn);
  }
};
