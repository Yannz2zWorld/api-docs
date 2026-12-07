'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Capcut",
  category: "Downloader",
  path: "/api/download/capcut-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Capcut video downloader",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/capcut", 'GET', values, cdn);
  }
};
