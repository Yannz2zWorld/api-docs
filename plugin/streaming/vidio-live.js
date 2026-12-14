'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Vidio Live TV & Streaming",
  category: "Streaming",
  path: "/api/streaming/vidio/live",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get all active live streaming channels and broadcasts from Vidio.com.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/vidio/live', 'GET', values, cdn);
  }
};
