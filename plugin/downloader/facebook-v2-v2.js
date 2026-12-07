'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Facebook Downloader",
  category: "Downloader",
  path: "/api/download/facebook-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Download video Facebook (HD / SD)",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/facebook", 'GET', values, cdn);
  }
};
