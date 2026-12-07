'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Donghub Episode",
  category: "Anime",
  path: "/api/anime/donghub/episode",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail episode, embed video streaming, list mirror, dan navigasi episode",
  parameters: [{"name":"url","required":true,"example":"battle-through-the-heavens-s5-episode-219-subtitle-indonesia"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/donghub/episode", 'GET', values, cdn);
  }
};
