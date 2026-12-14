'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "FF Price Calculator Booyah",
  category: "Tools",
  path: "/api/tools/ffprice",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "FF Price Calculator Booyah.",
  parameters: [
    { name: "Mode", required: true, description: "Mode" },
    { name: "level", required: false, description: "level" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/ffprice", 'GET', values, cdn);
  }
};
