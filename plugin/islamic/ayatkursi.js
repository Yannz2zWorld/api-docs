'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ayatkursi",
  category: "Islamic",
  path: "/api/islamic/ayatkursi",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Ayatkursi (islami).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/islamic/ayatkursi", 'GET', values, cdn);
  }
};
