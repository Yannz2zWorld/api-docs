'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Nekopoi Home",
  category: "Anime Hen",
  path: "/api/anime-hen/nekopoi/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil konten rekomendasi, episode terbaru, info terkini, dan JAV terbaru dari Nekopoi",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/nekopoi/home", 'GET', values, cdn);
  }
};
