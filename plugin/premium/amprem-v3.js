'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Amprem 4",
  category: "Premium",
  path: "/api/premium/amprem-v3",
  method: 'GET',
  premium: true,
  source: 'apicloud',
  description: "Amprem 4 (khusus Premium).",
  parameters: [
    { name: "action", required: true, description: "Jenis aksi" },
    { name: "email", required: false, description: "email" },
    { name: "link", required: false, description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/premium/amprem4", 'GET', values, cdn);
  }
};
