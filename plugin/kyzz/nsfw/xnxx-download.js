'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "XNXX Download",
  category: "Nsfw",
  path: "/api/nsfw/xnxx/download",
  method: 'GET',
  premium: 'SULTAN',
  source: 'kyzz',
  description: "Ambil link download MP4 (high/low quality) & HLS m3u8 langsung dari URL video XNXX",
  parameters: [{"name":"url","required":true,"example":"https://www.xnxx.com/video-1fxkgld7/seductive_japanese_star_delivers_passionate_oral_before_steamy_action"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/xnxx/download", 'GET', values, cdn);
  }
};
