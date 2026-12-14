'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "GitHub Repository Downloader",
  category: "Downloader",
  path: "/api/download/github-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Download complete GitHub project source code archives as ZIP or TAR.GZ with comprehensive repository metadata.",
  parameters: [
    {name: "url",required: true,description: "GitHub repository URL (e.g. https://github.com/owner/repo or https://github.com/owner/repo/tree/branch)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/github', 'GET', values, cdn);
  }
};
