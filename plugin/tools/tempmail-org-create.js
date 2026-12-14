'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "TempMail Org Create Mailbox",
  category: "Tools",
  path: "/api/tools/tempmail/org/create",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Create a disposable Temp-Mail mailbox and receive an access token.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/tempmail/org/create', 'GET', values, cdn);
  }
};
