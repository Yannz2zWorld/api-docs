'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Google Drive Downloader",
  category: "Downloader",
  path: "/api/download/gdrive",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch complete metadata, direct download link, and file details from Google Drive.",
  parameters: [
    {name: "url",required: true,example: "https://drive.google.com/file/d/1OajK0hWcAlqAIsTTXdF4NYXa9KDtsGr6/view?usp=sharing",description: "Google Drive share link or File ID"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/gdrive', 'GET', values, cdn);
  }
};
