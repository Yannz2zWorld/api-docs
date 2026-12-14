'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Remove Background V2",
  category: "Tools",
  path: "/api/tools/removebg-v5",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Remove Background V2.",
  parameters: [
    { name: "url", required: true, example: "https://httpbin.org/image/jpeg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/removebgv2", 'GET', values, cdn);
  }
};
