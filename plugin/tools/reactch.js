'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "React Channel V3",
  category: "Tools",
  path: "/api/tools/reactch",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "React Channel V3.",
  parameters: [
    { name: "url", required: true, description: "Link" },
    { name: "reaction", required: false, description: "reaction" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/reactch-v3", 'GET', values, cdn);
  }
};
