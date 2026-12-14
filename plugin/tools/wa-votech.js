'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Vote Channel",
  category: "Tools",
  path: "/api/tools/wa-votech",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Vote Channel.",
  parameters: [
    { name: "url", required: true, description: "Link" },
    { name: "option", required: false, description: "option" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/wa-votech", 'GET', values, cdn);
  }
};
