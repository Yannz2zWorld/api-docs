'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DrakorKu Stream & Download",
  category: "Streaming",
  path: "/api/streaming/drama/drakorku/stream",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Resolve streaming MP4 video URL and download link for a drama episode.",
  parameters: [
    {name: "id",required: true,description: "Drama title, URL, video ID, or series ID"},
    {name: "episode",required: false,description: "Episode number to watch (default: 1)"},
    {name: "quality",required: false,example: "hd",description: "Video quality enum: hd, sd"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/drakorku/stream', 'GET', values, cdn);
  }
};
