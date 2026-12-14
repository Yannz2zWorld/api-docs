'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "TMailCloud Create Mailbox",
  category: "Tools",
  path: "/api/tools/tempmail/tmailcloud/create",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Create a disposable TMailCloud email address (select a domain from the enum catalogue or allow random selection).",
  parameters: [
    {name: "domain",required: false,example: "tmailcloud.my.id",description: "Domain to use (choose from the available catalogue)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/tmailcloud/create', 'GET', values, cdn);
  }
};
