'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Xiaohongshu Downloader",
  category: "Downloader",
  path: "/api/download/xhs",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download images and MP4 videos with metadata from Xiaohongshu (XHS) posts.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/xhs', 'GET', values, cdn);
  }
};
