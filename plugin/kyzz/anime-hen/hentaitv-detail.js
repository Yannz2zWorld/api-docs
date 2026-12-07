'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HentaiTV Detail",
  category: "Anime Hen",
  path: "/api/anime-hen/hentaitv/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail episode anime hentai, cover, tag, dan URL embed stream player",
  parameters: [{"name":"slug","required":true,"example":"kanojo-saimin-episode-1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hentaitv/detail", 'GET', values, cdn);
  }
};
