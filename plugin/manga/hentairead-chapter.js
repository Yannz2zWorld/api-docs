'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "HentaiRead — Chapter",
  category: "Manga",
  path: "/api/manga/hentairead/chapter",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch all page images from a HentaiRead chapter.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/hentairead/chapter', 'GET', values, cdn);
  }
};
