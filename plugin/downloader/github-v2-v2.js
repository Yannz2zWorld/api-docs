'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Gitclone",
  category: "Downloader",
  path: "/api/download/github-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Clone github repositori",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/github", 'GET', values, cdn);
  }
};
