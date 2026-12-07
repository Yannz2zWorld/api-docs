'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "QR Code Generator V2",
  category: "Tools",
  path: "/api/tools/qrcode-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generate QR code dari teks atau URL (1:1 square ratio, background putih)",
  parameters: [{"name":"text","required":true,"example":"https://apiz2z.web.id"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/qrcode", 'GET', values, cdn);
  }
};
