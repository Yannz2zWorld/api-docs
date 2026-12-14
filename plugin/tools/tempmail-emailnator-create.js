'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Emailnator Create Email",
  category: "Tools",
  path: "/api/tools/tempmail/emailnator/create",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Create a temporary Emailnator email address (supports domain, gmail plus, gmail dot, and googlemail).",
  parameters: [
    {name: "id",required: false,example: "1",description: "Email type ID: 1 (Domain), 2 (Plus Gmail), 3 (Dot Gmail), 8 (Googlemail) - Optional"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/emailnator/create', 'GET', values, cdn);
  }
};
