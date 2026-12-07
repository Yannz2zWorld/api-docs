'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WhatMusic ISRC Lookup",
  category: "Music",
  path: "/api/music/whatmusic/isrc",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari detail lagu Apple Music, preview audio, dan link Shazam berdasarkan kode ISRC",
  parameters: [{"name":"isrc","required":true,"example":"IDUM72500264"},{"name":"country","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/whatmusic/isrc", 'GET', values, cdn);
  }
};
