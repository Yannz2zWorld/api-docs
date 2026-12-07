'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "To Manga",
  category: "Ai Image",
  path: "/api/ai-image/tomanga",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Ubah gambar jadi komik Manga Jepang",
  parameters: [{"name":"media","required":true,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/tomanga", 'POST', values, cdn, ["media"]);
  }
};
