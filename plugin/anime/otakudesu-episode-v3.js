'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Otakudesu Episode Detail",
  category: "Anime",
  path: "/api/anime/otakudesu/episode-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Episode details, stream iframe, and download links from Otakudesu",
  parameters: [
    {name: "url",required: true,description: "Otakudesu episode page URL"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/otakudesu/episode', 'GET', values, cdn);
  }
};
