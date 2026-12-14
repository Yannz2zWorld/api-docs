'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DramaBox Categories",
  category: "Streaming",
  path: "/api/streaming/dramabox/categories",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve the list of available drama genres and categories from DramaBox.",
  parameters: [
    {name: "lang",required: false,description: "Content language code (default: en)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/dramabox/categories', 'GET', values, cdn);
  }
};
