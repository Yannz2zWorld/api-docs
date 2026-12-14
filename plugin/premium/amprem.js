'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Amprem V2",
  category: "Premium",
  path: "/api/premium/amprem",
  method: 'GET',
  premium: true,
  source: 'apicloud',
  description: "Amprem V2 (khusus Premium).",
  parameters: [
    { name: "action", required: true, example: "auto", description: "Pilihan: auto, resume, tempmail, send, inbox, verify, stats, atau" },
    { name: "email", required: false, description: "email" },
    { name: "link", required: false, example: "https://httpbin.org/image/jpeg", description: "Link" },
    { name: "domain", required: false, description: "domain" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/premium/amprem2", 'GET', values, cdn);
  }
};
