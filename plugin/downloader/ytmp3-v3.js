'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "YouTube Audio Downloader (ytmp3)",
  category: "Downloader",
  path: "/api/download/ytmp3-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download YouTube audio via SaveTube with all available bitrates as direct short streams.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/ytmp3', 'GET', values, cdn);
  }
};
