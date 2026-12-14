'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "RCH",
  category: "Tools",
  path: "/api/tools/rch",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "RCH.",
  parameters: [
    { name: "link", required: true, description: "Link" },
    { name: "emoji", required: false, description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/rchv2", 'GET', values, cdn);
  }
};
