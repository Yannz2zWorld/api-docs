'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DrakorKu Live TV",
  category: "Streaming",
  path: "/api/streaming/drama/drakorku/tv",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get live TV streaming channels from DrakorKu.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/drakorku/tv', 'GET', values, cdn);
  }
};
