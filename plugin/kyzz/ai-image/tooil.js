'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "To Oil",
  category: "Ai Image",
  path: "/api/ai-image/tooil",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Ubah gambar jadi lukisan cat minyak klasik",
  parameters: [{"name":"media","required":true,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/tooil", 'POST', values, cdn, ["media"]);
  }
};
