'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DramaWave Feed",
  category: "Streaming",
  path: "/api/streaming/dramawave/feed",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get popular/recommended Asian drama series feed from DramaWave (up to 70 items).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/dramawave/feed', 'GET', values, cdn);
  }
};
