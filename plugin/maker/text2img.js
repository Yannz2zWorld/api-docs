'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Text2img",
  category: "Maker",
  path: "/api/maker/text2img",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Text2img.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/text2img", 'GET', values, cdn);
  }
};
