'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Blur Image",
  category: "Tools",
  path: "/api/tools/toblur",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Blur Image.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "url", required: true, description: "Link" },
    { name: "type", required: false, description: "type" },
    { name: "radius", required: false, description: "radius" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/toblur", 'GET', values, cdn);
  }
};
