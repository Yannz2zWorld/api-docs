'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "To Ghibli",
  category: "Ai Image",
  path: "/api/ai-image/toghibli",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Ubah gambar jadi gaya Studio Ghibli",
  parameters: [{"name":"media","required":true,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/toghibli", 'POST', values, cdn, ["media"]);
  }
};
