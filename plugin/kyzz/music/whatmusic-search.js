'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WhatMusic Search",
  category: "Music",
  path: "/api/music/whatmusic/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari lagu di Apple Music / iTunes lengkap dengan preview audio, cover art 600px, link Apple Music, dan link Shazam",
  parameters: [{"name":"query","required":true,"example":"Bahagia Lagi"},{"name":"limit","required":false,"example":"10"},{"name":"country","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/whatmusic/search", 'GET', values, cdn);
  }
};
