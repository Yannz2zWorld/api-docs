'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Generator Email Create",
  category: "Tools",
  path: "/api/tools/tempmail/generator/email/create",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Create a new temporary email address. Choose a domain from enum or let it choose randomly.",
  parameters: [
    {name: "domain",required: false,example: "acqq.dev",description: "domain"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/generator/email/create', 'GET', values, cdn);
  }
};
