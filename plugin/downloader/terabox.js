'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Terabox Downloader",
  category: "Downloader",
  path: "/api/download/terabox",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download file dan video dari link Terabox.",
  parameters: [
    {name: "url",required: true,example: "https://1024terabox.com/s/1xxxx",description: "Link share Terabox"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/terabox', 'GET', values, cdn);
  }
};
