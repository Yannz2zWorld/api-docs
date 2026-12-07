'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AIO Downloader",
  category: "Downloader",
  path: "/api/download/aio",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download & convert video/audio dari berbagai platform (TikTok, FB, Twitter, IG, Vimeo, Dailymotion, dll)",
  parameters: [{"name":"url","required":true,"example":"https://dai.ly/xakx21i"},{"name":"format","required":false},{"name":"quality","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/aio", 'GET', values, cdn);
  }
};
