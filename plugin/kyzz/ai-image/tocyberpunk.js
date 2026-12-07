'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "To Cyberpunk",
  category: "Ai Image",
  path: "/api/ai-image/tocyberpunk",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Ubah gambar jadi tema futuristik Cyberpunk",
  parameters: [{"name":"media","required":true,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/tocyberpunk", 'POST', values, cdn, ["media"]);
  }
};
