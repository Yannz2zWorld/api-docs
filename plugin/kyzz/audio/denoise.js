'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Audio & Video Noise Reducer",
  category: "Audio",
  path: "/api/audio/denoise",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Meredam noise dari file audio/video menggunakan model AI NR v4.0",
  parameters: [{"name":"url","required":true,"example":"https://files.catbox.moe/example.mp3"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/audio/denoise", 'GET', values, cdn);
  }
};
