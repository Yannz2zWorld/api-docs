'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "AllInOne",
  category: "Downloader",
  path: "/api/download/aio-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "All in One Social Media Downloader (Support: Instagram, TikTok, Twitter/X, Facebook, YouTube, dll)",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/aio", 'GET', values, cdn);
  }
};
