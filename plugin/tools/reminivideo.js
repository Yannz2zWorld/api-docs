'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Remini Video HD V2",
  category: "Tools",
  path: "/api/tools/reminivideo",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Remini Video HD V2.",
  parameters: [
    { name: "url", required: true, description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/reminivideov2", 'GET', values, cdn);
  }
};
