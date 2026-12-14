'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Screenshot Website",
  category: "Tools",
  path: "/api/tools/ssweb-v5",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Screenshot halaman website dari link-nya.",
  parameters: [
    { name: "url", required: true, example: "https://example.com", description: "Link website" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud('/tools/ssweb', 'GET', values, cdn);
  }
};
