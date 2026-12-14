'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Jadi Pixar",
  category: "Maker",
  path: "/api/maker/jadipixar",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Jadi Pixar.",
  parameters: [
    { name: "s", required: true, description: "s" },
    { name: "url", required: true, example: "https://httpbin.org/image/jpeg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/jadipixar", 'GET', values, cdn);
  }
};
