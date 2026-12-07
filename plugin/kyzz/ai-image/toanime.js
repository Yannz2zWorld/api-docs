'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "To Anime",
  category: "Ai Image",
  path: "/api/ai-image/toanime",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Ubah gambar jadi gaya Anime Jepang",
  parameters: [{"name":"media","required":true,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/toanime", 'POST', values, cdn, ["media"]);
  }
};
