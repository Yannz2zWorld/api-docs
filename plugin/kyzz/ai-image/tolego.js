'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "To Lego",
  category: "Ai Image",
  path: "/api/ai-image/tolego",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Ubah gambar jadi gaya karakter Lego",
  parameters: [{"name":"media","required":true,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/tolego", 'POST', values, cdn, ["media"]);
  }
};
