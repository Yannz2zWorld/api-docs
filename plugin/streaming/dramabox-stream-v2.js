'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DramaBox Stream",
  category: "Streaming",
  path: "/api/streaming/dramabox/stream-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Obtain direct video playback and download URLs for a specific drama episode.",
  parameters: [
    {name: "bookId",required: true,description: "DramaBox drama ID (e.g. 42000030304) or share link"},
    {name: "episode",required: false,description: "Episode number (default: 1) or chapter ID"},
    {name: "format",required: false,description: "Video stream format (mp4 or m3u8, default: mp4)"},
    {name: "lang",required: false,description: "Content language code (default: en)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/dramabox/stream', 'GET', values, cdn);
  }
};
