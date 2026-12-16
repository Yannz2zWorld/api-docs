'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Spam OTP",
  category: "Tools",
  path: "/api/tools/spamotp",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Kirim OTP beruntun ke satu nomor lewat banyak layanan sekaligus.",
  parameters: [
    { name: "nomor", required: true, description: "Nomor tujuan, contoh 6285282426298" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/premium/spamotp", 'GET', values, cdn);
  }
};
