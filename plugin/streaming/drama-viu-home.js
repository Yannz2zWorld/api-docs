'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Viu Homepage & Top 20",
  category: "Streaming",
  path: "/api/streaming/drama/viu/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get Viu featured banners, Top 20 trending series, and category grids.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/viu/home', 'GET', values, cdn);
  }
};
