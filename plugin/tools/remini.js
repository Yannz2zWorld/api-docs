'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Remini",
  category: "Tools",
  path: "/api/tools/remini",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Remini.",
  parameters: [
    { name: "url", required: true, example: "https://httpbin.org/image/jpeg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/remini", 'GET', values, cdn);
  }
};
