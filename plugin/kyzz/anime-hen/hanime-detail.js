'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hanime Detail",
  category: "Anime Hen",
  path: "/api/anime-hen/hanime/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail video, tag, dan link streaming/download dari Hanime.tv",
  parameters: [{"name":"url","required":true,"example":"https://hanime.tv/videos/hentai/concerto-1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hanime/detail", 'GET', values, cdn);
  }
};
