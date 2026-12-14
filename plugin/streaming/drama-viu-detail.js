'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Viu Detail & Episodes",
  category: "Streaming",
  path: "/api/streaming/drama/viu/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get full metadata, synopsis, cast, and episode catalog for a Viu product or series.",
  parameters: [
    {name: "id",required: true,description: "Product ID or Series ID"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/viu/detail', 'GET', values, cdn);
  }
};
