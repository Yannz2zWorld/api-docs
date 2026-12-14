'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "KOL.ID Downloader",
  category: "Downloader",
  path: "/api/download/kolid",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download videos, photos, reels, and stories from Instagram via KOL.ID API.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/kolid', 'GET', values, cdn);
  }
};
