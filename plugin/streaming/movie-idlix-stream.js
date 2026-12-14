'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "IDLIX Stream & Resolve",
  category: "Streaming",
  path: "/api/streaming/movie/idlix/stream",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Resolve streaming URL (m3u8), qualities (360p, 480p, 720p, 1080p), and subtitles for IDLIX movie or series episode.",
  parameters: [
    {name: "id",required: true,description: "Movie/series title, query, or UUID"},
    {name: "season",required: false,description: "Season number (optional)"},
    {name: "episode",required: false,description: "Episode number (optional)"},
    {name: "quality",required: false,example: "360p",description: "Quality enum: 360p, 480p, 720p, 1080p"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/movie/idlix/stream', 'GET', values, cdn);
  }
};
