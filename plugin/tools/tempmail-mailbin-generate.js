'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Mailbin Generate Mailbox",
  category: "Tools",
  path: "/api/tools/tempmail/mailbin/generate",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate a new temporary disposable email address using domain enum.",
  parameters: [
    {name: "domain",required: false,example: "benn.mom",description: "Domain enum: benn.mom, luca.surf, gomall.buzz, gomall.rest, gomall.sbs, mailbin.buzz, gomart.website, nina.surf, gomall.space, gomall.cyou, mailbin.cyou, mailbin.sbs, mailbin.store, mailc.online, mailc.site"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/mailbin/generate', 'GET', values, cdn);
  }
};
