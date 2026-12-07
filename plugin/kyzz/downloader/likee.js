'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Likee Downloader",
  category: "Downloader",
  path: "/api/download/likee",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download video Likee tanpa watermark dengan resolusi tinggi",
  parameters: [{"name":"url","required":true,"example":"https://l.likee.video/v/zh4Gqt"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/likee", 'GET', values, cdn);
  }
};
