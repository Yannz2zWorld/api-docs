'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Alight Motion Preset Finder",
  category: "Search",
  path: "/api/search/preset",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Scans TikTok video description, bio, comments, and bio-link to extract Alight Motion preset links.",
  parameters: [
    {name: "url",required: true,example: "https://vt.tiktok.com/ZSbmR9kCu/",description: "TikTok video link or ID (e.g. https://vt.tiktok.com/ZSbmR9kCu/)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/preset', 'GET', values, cdn);
  }
};
