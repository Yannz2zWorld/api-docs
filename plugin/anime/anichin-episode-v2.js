'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Anichin Episode",
  category: "Anime",
  path: "/api/anime/anichin/episode-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil data satu episode Anichin: server embed, link download, navigasi prev/next.",
  parameters: [{"name":"slug","required":true,"example":"way-of-choices-episode-22-subtitle-indonesia","description":"Slug episode anime"}],
  async run({ values, cdn }) {
    return proxyDinonic("/anime/anichin/episode", 'GET', values, cdn);
  }
};
