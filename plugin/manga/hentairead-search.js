'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "HentaiRead — Search",
  category: "Manga",
  path: "/api/manga/hentairead/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search doujin on HentaiRead (hentairead.org)",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/hentairead/search', 'GET', values, cdn);
  }
};
