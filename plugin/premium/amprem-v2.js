'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Amprem",
  category: "Premium",
  path: "/api/premium/amprem-v2",
  method: 'GET',
  premium: true,
  source: 'apicloud',
  description: "Amprem (khusus Premium).",
  parameters: [
    { name: "action", required: true, description: "Jenis aksi" },
    { name: "email", required: false, description: "email" },
    { name: "link", required: false, description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/premium/amprem", 'GET', values, cdn);
  }
};
