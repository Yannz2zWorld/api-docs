'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Telegram Channel Stalk",
  category: "Stalker",
  path: "/api/stalker/telegram-channel",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil informasi detail channel Telegram (subscribers, deskripsi, foto profil, dll)",
  parameters: [{"name":"username","required":true}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/telegram-channel", 'GET', values, cdn);
  }
};
