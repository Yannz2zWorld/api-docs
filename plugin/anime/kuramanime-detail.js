'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Kuramanime — Detail",
  category: "Anime",
  path: "/api/anime/kuramanime/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve detailed information and episode list from Kuramanime.",
  parameters: [
    {name: "url",required: true,description: "Kuramanime anime URL or slug"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/kuramanime/detail', 'GET', values, cdn);
  }
};
