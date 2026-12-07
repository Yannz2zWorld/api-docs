'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hanime Download MP4",
  category: "Anime Hen",
  path: "/api/anime-hen/hanime/download",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil link stream & download video MP4 langsung dari Hanime.tv",
  parameters: [{"name":"url","required":true,"example":"https://hanime.tv/videos/hentai/hitori-tsuma-1"},{"name":"quality","required":false,"description":"pilihan: 360p, 480p, 720p"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hanime/download", 'GET', values, cdn);
  }
};
