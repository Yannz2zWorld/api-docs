'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeIn Episodes",
  category: "Anime",
  path: "/api/anime/animein/episodes",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar episode anime",
  parameters: [{"name":"url","required":true,"example":"426"},{"name":"page","required":false,"example":"0"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animein/episodes", 'GET', values, cdn);
  }
};
