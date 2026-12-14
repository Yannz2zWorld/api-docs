'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Cek Msg Tmp Mail",
  category: "Tools",
  path: "/api/tools/cek-msg-tmp-mail",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek Msg Tmp Mail.",
  parameters: [
    { name: "email", required: true, description: "email" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/cek-msg-tmp-mail", 'GET', values, cdn);
  }
};
