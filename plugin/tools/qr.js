'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "QR Tools Make",
  category: "Tools",
  path: "/api/tools/qr",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "QR Tools Make.",
  parameters: [
    { name: "type", required: true, example: "make", description: "type" },
    { name: "text", required: false, description: "Teks" },
    { name: "url", required: false, example: "https://httpbin.org/image/jpeg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/qr", 'GET', values, cdn);
  }
};
