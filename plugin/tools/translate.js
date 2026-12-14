'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Translate",
  category: "Tools",
  path: "/api/tools/translate",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Translate.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "lang", required: true, description: "lang" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/translate", 'GET', values, cdn);
  }
};
