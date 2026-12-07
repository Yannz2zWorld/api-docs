'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Telegram Group Stalk",
  category: "Stalker",
  path: "/api/stalker/telegram-group",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil informasi detail group / supergroup Telegram (members, deskripsi, foto profil, dll)",
  parameters: [{"name":"username","required":true}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/telegram-group", 'GET', values, cdn);
  }
};
