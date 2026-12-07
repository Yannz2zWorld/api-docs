'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Telegram User Stalk",
  category: "Stalker",
  path: "/api/stalker/telegram-user",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil informasi detail akun user Telegram (username, bio, foto profil, status premium, dll)",
  parameters: [{"name":"username","required":true}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/telegram-user", 'GET', values, cdn);
  }
};
