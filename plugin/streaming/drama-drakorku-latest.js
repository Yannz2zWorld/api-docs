'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DrakorKu Latest Catalog",
  category: "Streaming",
  path: "/api/streaming/drama/drakorku/latest",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get the latest Korean drama episodes and releases (up to 70 items).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/drakorku/latest', 'GET', values, cdn);
  }
};
