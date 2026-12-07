'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "TikTok Downloader",
  category: "Downloader",
  path: "/api/download/tiktok",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download video TikTok tanpa watermark atau streaming langsung",
  parameters: [{"name":"action","required":false,"example":"false","description":"pilihan: true, false"},{"name":"url","required":false,"example":"https://vm.tiktok.com/ZMkLUepnW/"},{"name":"c","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/tiktok", 'GET', values, cdn);
  }
};
