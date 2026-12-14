'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Surah",
  category: "Islamic",
  path: "/api/islamic/surah-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Surah (islami).",
  parameters: [
    { name: "no", required: true, example: "1", description: "no" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/muslim/surah", 'GET', values, cdn);
  }
};
