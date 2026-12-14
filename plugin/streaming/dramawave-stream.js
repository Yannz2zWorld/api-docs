'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DramaWave Stream & Download",
  category: "Streaming",
  path: "/api/streaming/dramawave/stream",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Unlock and resolve streaming URL (m3u8), audio, and subtitles for a drama episode.",
  parameters: [
    {name: "series_id",required: true,description: "Drama Series ID or URL"},
    {name: "episode",required: false,description: "Episode number to watch (default: 1)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/dramawave/stream', 'GET', values, cdn);
  }
};
