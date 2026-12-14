'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Temp Mail Inbox",
  category: "Tools",
  path: "/api/tools/tempmail",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Temp Mail Inbox.",
  parameters: [
    { name: "action", required: true, example: "new", description: "Jenis aksi" },
    { name: "email", required: false, description: "email" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/temporaryemail/tempmail", 'GET', values, cdn);
  }
};
