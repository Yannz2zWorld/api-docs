'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "CapCut Template Downloader",
  category: "Downloader",
  path: "/api/download/capcut-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download videos and retrieve metadata from CapCut templates.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/capcut', 'GET', values, cdn);
  }
};
