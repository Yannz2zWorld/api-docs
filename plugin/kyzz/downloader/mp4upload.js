'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Mp4Upload Downloader",
  category: "Downloader",
  path: "/api/download/mp4upload",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Direct video stream extractor untuk Mp4Upload",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/mp4upload", 'GET', values, cdn);
  }
};
