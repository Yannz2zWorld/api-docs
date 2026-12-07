'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Instagram",
  category: "Downloader",
  path: "/api/download/instagram-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Instagram downloader",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/instagram", 'GET', values, cdn);
  }
};
