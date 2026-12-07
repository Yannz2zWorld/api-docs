'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "QR Code to Text Reader",
  category: "Tools",
  path: "/api/tools/qr2text",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Baca dan decode isi teks/link dari gambar QR Code",
  parameters: [{"name":"url","required":true,"example":"https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=HelloKyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/qr2text", 'GET', values, cdn);
  }
};
