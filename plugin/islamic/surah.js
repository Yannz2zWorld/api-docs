'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Surah",
  category: "Islamic",
  path: "/api/islamic/surah",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Surah (islami).",
  parameters: [
    { name: "no", required: true, example: "1", description: "no" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/islamic/surah", 'GET', values, cdn);
  }
};
