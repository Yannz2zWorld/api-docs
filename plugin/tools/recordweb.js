'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Record Web",
  category: "Tools",
  path: "/api/tools/recordweb",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Record Web.",
  parameters: [
    { name: "url", required: true, example: "https://httpbin.org/image/jpeg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/recordweb", 'GET', values, cdn);
  }
};
