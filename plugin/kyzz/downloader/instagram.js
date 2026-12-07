'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Instagram Downloader",
  category: "Downloader",
  path: "/api/download/instagram",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download post/reels/carousel/story Instagram (foto & video)",
  parameters: [{"name":"url","required":true,"example":"https://www.instagram.com/reel/DHJL0NzJJ4S/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/instagram", 'GET', values, cdn);
  }
};
