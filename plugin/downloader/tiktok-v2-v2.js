'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Tiktok",
  category: "Downloader",
  path: "/api/download/tiktok-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Tiktok downloader",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/tiktok", 'GET', values, cdn);
  }
};
