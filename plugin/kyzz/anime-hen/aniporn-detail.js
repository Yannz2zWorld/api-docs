'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AniPorn Detail",
  category: "Anime Hen",
  path: "/api/anime-hen/aniporn/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail lengkap video, tag, statistik, direct stream MP4, dan direct link download AniPorn",
  parameters: [{"name":"video_id","required":false,"example":"261122"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/aniporn/detail", 'GET', values, cdn);
  }
};
