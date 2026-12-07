'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Telegram Sticker',
  category: 'Tools',
  path: '/api/tools/telegram-sticker',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get stickers from Telegram sticker pack',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/telegram-sticker', 'GET', values, cdn);
  }
};
