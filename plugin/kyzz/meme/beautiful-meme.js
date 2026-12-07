'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Beautiful Meme",
  category: "Meme",
  path: "/api/meme/beautiful-meme",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Buat meme \"beautiful\"",
  parameters: [{"name":"image","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/meme/beautiful-meme", 'POST', values, cdn);
  }
};
