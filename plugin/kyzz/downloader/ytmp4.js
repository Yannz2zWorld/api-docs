'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "YouTube to MP4",
  category: "Downloader",
  path: "/api/download/ytmp4",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download video MP4 dari video YouTube tanpa yt-dlp",
  parameters: [{"name":"url","required":true,"example":"https://youtu.be/nNcWorl87h0"},{"name":"quality","required":false,"example":"720"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/ytmp4", 'GET', values, cdn);
  }
};
