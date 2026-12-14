'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Preset AlightMotion Finder",
  category: "Tools",
  path: "/api/tools/amfind-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Preset AlightMotion Finder.",
  parameters: [
    { name: "url", required: true, description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/amfind", 'GET', values, cdn);
  }
};
