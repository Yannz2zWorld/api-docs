'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hentai Haven Download",
  category: "Anime Hen",
  path: "/api/anime-hen/hentaihaven/download",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil link stream langsung MP4 & HLS m3u8 asli dari postingan episode Hentai Haven",
  parameters: [{"name":"url","required":true,"example":"https://hentaihaven.xxx/watch/mugoku-no-kuni-no-alice/episode-2/"},{"name":"quality","required":false,"description":"pilihan: 360p, 720p"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hentaihaven/download", 'GET', values, cdn);
  }
};
