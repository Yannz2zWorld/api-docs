'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Videy",
  category: "Downloader",
  path: "/api/downloader/videy-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Videy downloader",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/videy", 'GET', values, cdn);
  }
};
