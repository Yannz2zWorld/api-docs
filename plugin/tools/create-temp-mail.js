'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Create Temp Mail",
  category: "Tools",
  path: "/api/tools/create-temp-mail",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Create Temp Mail.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/create-temp-mail", 'GET', values, cdn);
  }
};
