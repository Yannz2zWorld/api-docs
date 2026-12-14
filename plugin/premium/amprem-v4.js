'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Amprem 5",
  category: "Premium",
  path: "/api/premium/amprem-v4",
  method: 'GET',
  premium: true,
  source: 'apicloud',
  description: "Amprem 5 (khusus Premium).",
  parameters: [
    { name: "action", required: true, description: "Jenis aksi" },
    { name: "email", required: false, description: "email" },
    { name: "link", required: false, description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/premium/amprem5", 'GET', values, cdn);
  }
};
