'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Viu By Category",
  category: "Streaming",
  path: "/api/streaming/drama/viu/category",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Filter Viu series by genre or category enum (returns up to 70 items).",
  parameters: [
    {name: "category",required: true,example: "Drama Korea",description: "Category enum: Drama Korea, Variety Show Korea, Drama Cina, Drama Thailand, Film Korea, Film, Anime, Drama Indonesia, Drama Turki, Viu Original, Variety Show, Drama Korea Romantis, Dub Bahasa Indonesia"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/viu/category', 'GET', values, cdn);
  }
};
