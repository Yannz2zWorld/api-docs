'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Styletext",
  category: "Tools",
  path: "/api/tools/styletext",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Styletext.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/styletext", 'GET', values, cdn);
  }
};
