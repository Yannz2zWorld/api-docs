'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Thrive — Genre",
  category: "Manga",
  path: "/api/manga/thrive/genre",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get manga by genre (pages 1-5) from thrive.moe",
  parameters: [
    {name: "genre",required: true,example: "action",description: "genre"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/thrive/genre', 'GET', values, cdn);
  }
};
