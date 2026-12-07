'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Otakudesu Episode",
  category: "Anime",
  path: "/api/anime/otakudesu/episode-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Stream iframe, MP4 proxy, mirror, dan download episode Otakudesu.",
  parameters: [{"name":"url","required":true,"example":"https://otakudesu.blog/episode/fxskc-episode-1-sub-indo/","description":"URL episode"}],
  async run({ values, cdn }) {
    return proxyDinonic("/anime/otakudesu/episode", 'GET', values, cdn);
  }
};
