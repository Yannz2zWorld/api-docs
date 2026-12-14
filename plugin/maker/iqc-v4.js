'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Iqc",
  category: "Maker",
  path: "/api/maker/iqc-v4",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Iqc.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/iqc", 'GET', values, cdn);
  }
};
