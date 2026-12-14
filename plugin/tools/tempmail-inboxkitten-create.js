'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "InboxKitten Create Email",
  category: "Tools",
  path: "/api/tools/tempmail/inboxkitten/create",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Create a temporary InboxKitten email address.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/inboxkitten/create', 'GET', values, cdn);
  }
};
