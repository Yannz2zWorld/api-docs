'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Brat Video",
  category: "Maker",
  path: "/api/maker/brat-video",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Brat Video.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/brat-video", 'GET', values, cdn);
  }
};
