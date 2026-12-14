'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Email Validator",
  category: "Tools",
  path: "/api/tools/email/validator",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Validate email format, verify DNS MX records, detect disposable domains, and verify mailbox deliverability via SMTP handshake.",
  parameters: [
    {name: "email",required: true,description: "The email address to validate and verify"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/email/validator', 'GET', values, cdn);
  }
};
