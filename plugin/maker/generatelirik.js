'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Generate Lirik",
  category: "Maker",
  path: "/api/maker/generatelirik",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Generate Lirik.",
  parameters: [
    { name: "prompt", required: true, description: "Prompt" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/generateLirik", 'GET', values, cdn);
  }
};
