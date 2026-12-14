'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MEGA Uploader",
  category: "Tools",
  path: "/api/tools/mega",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Upload files to MEGA cloud storage with auto-generated account and get direct share links.",
  parameters: [
    {name: "file",required: false,description: "file"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/mega', 'POST', values, cdn);
  }
};
