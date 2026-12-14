'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Remove Background",
  category: "Tools",
  path: "/api/tools/removebg-v4",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Remove Background.",
  parameters: [
    { name: "url", required: true, example: "https://httpbin.org/image/jpeg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/removebg", 'GET', values, cdn);
  }
};
