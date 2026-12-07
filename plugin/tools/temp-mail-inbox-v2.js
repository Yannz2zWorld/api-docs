'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "TempMail Inbox",
  category: "Tools",
  path: "/api/tools/temp-mail/inbox-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Mengecek daftar pesan masuk dan kode OTP dari email sementara",
  parameters: [{"name":"token","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/tempmail-inbox", 'GET', values, cdn);
  }
};
