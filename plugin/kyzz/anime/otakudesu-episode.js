'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Otakudesu Episode Stream & Download",
  category: "Anime",
  path: "/api/anime/otakudesu/episode",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan link streaming iframe dan link download per kualitas resolusi untuk episode anime di Otakudesu",
  parameters: [{"name":"slug","required":true,"example":"syla-episode-9-sub-indo"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/otakudesu/episode", 'GET', values, cdn);
  }
};
