'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Mediafire",
  category: "Downloader",
  path: "/api/download/mediafire-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Mediafire Downloader",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/mediafire", 'GET', values, cdn);
  }
};
