'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Snackvideo",
  category: "Downloader",
  path: "/api/downloader/snackvideo-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Snackvideo downloader",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/snackvideo", 'GET', values, cdn);
  }
};
