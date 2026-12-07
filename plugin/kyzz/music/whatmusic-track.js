'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WhatMusic Track Detail",
  category: "Music",
  path: "/api/music/whatmusic/track",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail metadata lagu, preview audio, cover art, dan link Shazam berdasarkan ID track iTunes atau URL Apple Music",
  parameters: [{"name":"id","required":true,"example":"1844582644"},{"name":"country","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/music/whatmusic/track", 'GET', values, cdn);
  }
};
