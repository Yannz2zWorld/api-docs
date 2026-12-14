'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Amprem v3",
  category: "Premium",
  path: "/api/premium/amprem-v5",
  method: 'GET',
  premium: true,
  source: 'apicloud',
  description: "Amprem v3 (khusus Premium).",
  parameters: [
    { name: "action", required: true, description: "Jenis aksi" },
    { name: "email", required: false, description: "email" },
    { name: "link", required: false, description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/premium/ampremv3", 'GET', values, cdn);
  }
};
