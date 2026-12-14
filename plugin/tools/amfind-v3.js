'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Preset AlightMotion Finder v2",
  category: "Tools",
  path: "/api/tools/amfind-v3",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Preset AlightMotion Finder v2.",
  parameters: [
    { name: "url", required: true, description: "Link" },
    { name: "Link", required: false, description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/amfind2", 'GET', values, cdn);
  }
};
