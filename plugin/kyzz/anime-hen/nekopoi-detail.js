'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Nekopoi Detail",
  category: "Anime Hen",
  path: "/api/anime-hen/nekopoi/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail lengkap postingan episode atau seri anime di Nekopoi (termasuk link download & streaming)",
  parameters: [{"name":"url","required":true,"example":"https://nekopoi.care/boy-meets-harem-animation-episode-1-subtitle-indonesia/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/nekopoi/detail", 'GET', values, cdn);
  }
};
