'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AniList Detail",
  category: "Anime",
  path: "/api/anime/anilist/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail lengkap anime dari AniList: judul, deskripsi (+ terjemahan ID), genre, studio, score, dan episode",
  parameters: [{"name":"url","required":true,"example":"https://anilist.co/anime/1/Cowboy-Bebop"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/anilist/detail", 'GET', values, cdn);
  }
};
