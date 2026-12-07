'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Lirik Lagu & Karaoke LRC",
  category: "Search",
  path: "/api/search/lirik-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari lirik lagu lengkap dan lirik sinkronisasi karaoke (LRC timestamps) dari database musik global",
  parameters: [{"name":"title","required":true},{"name":"artist","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/lirik", 'GET', values, cdn);
  }
};
