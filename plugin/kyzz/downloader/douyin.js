'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Douyin Video Downloader",
  category: "Downloader",
  path: "/api/download/douyin",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download video dan audio Douyin tanpa watermark",
  parameters: [{"name":"url","required":true,"example":"https://v.douyin.com/L4NpDJ6/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/douyin", 'GET', values, cdn);
  }
};
