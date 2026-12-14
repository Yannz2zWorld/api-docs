'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "SS Web",
  category: "Tools",
  path: "/api/tools/ssweb-v6",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "SS Web.",
  parameters: [
    { name: "url", required: true, example: "https://example.com", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/ssweb", 'GET', values, cdn);
  }
};
