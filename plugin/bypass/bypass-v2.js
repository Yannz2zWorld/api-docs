'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Bypass Ecosystem Executors",
  category: "Bypass",
  path: "/api/bypass/bypass-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bypass Ecosystem Executors.",
  parameters: [
    { name: "type", required: true, example: "supported", description: "type" },
    { name: "q", required: false, description: "Kata kunci" },
    { name: "id", required: false, example: "1", description: "ID" },
    { name: "site", required: false, description: "site" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/bypass/bypass", 'GET', values, cdn);
  }
};
