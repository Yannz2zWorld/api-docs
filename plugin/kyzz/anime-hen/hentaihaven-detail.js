'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hentai Haven Detail",
  category: "Anime Hen",
  path: "/api/anime-hen/hentaihaven/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail lengkap postingan episode/seri di Hentai Haven (termasuk deskripsi, episode & genre)",
  parameters: [{"name":"url","required":true,"example":"https://hentaihaven.xxx/watch/sinisistar/episode-1/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hentaihaven/detail", 'GET', values, cdn);
  }
};
