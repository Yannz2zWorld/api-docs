'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "HentaiRead — Genres",
  category: "Manga",
  path: "/api/manga/hentairead/genres",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search doujin by genre on HentaiRead (hentairead.org)",
  parameters: [
    {name: "genre",required: true,example: "ahegao",description: "genre"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/hentairead/genres', 'GET', values, cdn);
  }
};
