'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sokuja Episode Stream & Download",
  category: "Anime",
  path: "/api/anime/sokuja/episode",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan link unduhan dan informasi episode anime dari Sokuja",
  parameters: [{"name":"slug","required":true,"example":"boruto-naruto-next-generations-episode-293-subtitle-indonesia"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/sokuja/episode", 'GET', values, cdn);
  }
};
