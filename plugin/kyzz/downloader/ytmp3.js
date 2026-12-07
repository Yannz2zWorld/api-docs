'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "YouTube to MP3",
  category: "Downloader",
  path: "/api/download/ytmp3",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download audio MP3 dari video YouTube",
  parameters: [{"name":"url","required":true,"example":"https://youtu.be/NJMEtaDTVtA"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/ytmp3", 'GET', values, cdn);
  }
};
