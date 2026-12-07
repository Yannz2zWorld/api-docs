'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Twitter",
  category: "Downloader",
  path: "/api/downloader/twitter-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Twitter Downloader",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/twitter", 'GET', values, cdn);
  }
};
