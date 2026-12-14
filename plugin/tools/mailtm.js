'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Mail tm Create",
  category: "Tools",
  path: "/api/tools/mailtm",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Mail tm Create.",
  parameters: [
    { name: "action", required: true, example: "create", description: "Pilihan: create, domains, inbox, read, delete" },
    { name: "token", required: false, description: "token" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/temporaryemail/mailtm", 'GET', values, cdn);
  }
};
