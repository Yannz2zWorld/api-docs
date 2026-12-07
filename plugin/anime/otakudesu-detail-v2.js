'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Otakudesu Detail",
  category: "Anime",
  path: "/api/anime/otakudesu/detail-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Detail anime dan daftar episode dari Otakudesu.",
  parameters: [{"name":"url","required":true,"example":"https://otakudesu.blog/anime/fx-senshi-kurumi-sub-indo/","description":"URL anime"}],
  async run({ values, cdn }) {
    return proxyDinonic("/anime/otakudesu/detail", 'GET', values, cdn);
  }
};
