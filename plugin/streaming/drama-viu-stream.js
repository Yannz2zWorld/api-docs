'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Viu Stream & Playback",
  category: "Streaming",
  path: "/api/streaming/drama/viu/stream",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Unlock and resolve streaming m3u8 playlist (240p, 480p, 720p, 1080p) and subtitles for a Viu episode.",
  parameters: [
    {name: "id",required: true,description: "Product ID, title, or video URL"},
    {name: "quality",required: false,example: "240p",description: "Quality enum: 240p, 480p, 720p, 1080p"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/viu/stream', 'GET', values, cdn);
  }
};
