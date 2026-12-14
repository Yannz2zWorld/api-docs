'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Shazam Recognize",
  category: "Tools",
  path: "/api/tools/shazam",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Shazam Recognize.",
  parameters: [
    { name: "action", required: true, description: "Pilihan: recognize, search, track" },
    { name: "url", required: false, description: "Link" },
    { name: "offset", required: false, description: "offset" },
    { name: "seconds", required: false, description: "seconds" },
    { name: "query", required: false, description: "Kata kunci" },
    { name: "limit", required: false, description: "limit" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/shazam", 'GET', values, cdn);
  }
};
