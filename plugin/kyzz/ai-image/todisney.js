'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "To Disney",
  category: "Ai Image",
  path: "/api/ai-image/todisney",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Ubah gambar jadi gaya Animasi Disney",
  parameters: [{"name":"media","required":true,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/todisney", 'POST', values, cdn, ["media"]);
  }
};
