'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "HentaiRead — Detail / Info",
  category: "Manga",
  path: "/api/manga/hentairead/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch details and chapter list from HentaiRead (hentairead.org).",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/hentairead/detail', 'GET', values, cdn);
  }
};
