'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Telegram Profile Stalk",
  category: "Stalker",
  path: "/api/stalker/telegram",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch Telegram user or channel public profile info (name, bio, avatar, label, flags) without MTProto sessions.",
  parameters: [
    {name: "username",required: true,description: "Telegram username or profile link (e.g. durov or https://t.me/durov)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/stalk/telegram', 'GET', values, cdn);
  }
};
