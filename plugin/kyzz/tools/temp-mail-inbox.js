'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Check Temp Mail Inbox",
  category: "Tools",
  path: "/api/tools/temp-mail/inbox",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cek kotak masuk email sementara berdasarkan alamat email dan/atau token",
  parameters: [{"name":"email","required":true,"example":"testuser@guerrillamailblock.com"},{"name":"token","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/temp-mail/inbox", 'GET', values, cdn);
  }
};
