'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Weibo Downloader",
  category: "Downloader",
  path: "/api/download/weibo",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download media (video/photos) from Weibo posts without login.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/weibo', 'GET', values, cdn);
  }
};
