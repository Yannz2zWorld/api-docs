'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Thrive — Search",
  category: "Manga",
  path: "/api/manga/thrive/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search manga on thrive.moe",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/thrive/search', 'GET', values, cdn);
  }
};
