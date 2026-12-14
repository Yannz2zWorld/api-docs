'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Thrive — Chapter",
  category: "Manga",
  path: "/api/manga/thrive/chapter",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get chapter images from thrive.moe",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/thrive/chapter', 'GET', values, cdn);
  }
};
