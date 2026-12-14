'use strict';
const { proxySiputzx } = require('../../lib/siputzxProxy');

module.exports = {
  name: "Quotes Anime",
  category: "Random",
  path: "/api/random/quotesanime-v2",
  method: 'GET',
  premium: false,
  source: 'siputzx',
  description: "Quote anime acak lengkap sama karakter, anime, dan gambarnya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxySiputzx('/api/r/quotesanime', 'GET', values, cdn);
  }
};
