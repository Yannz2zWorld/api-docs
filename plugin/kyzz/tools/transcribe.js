'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Transcribe Audio",
  category: "Tools",
  path: "/api/tools/transcribe",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Transkripsi file audio menjadi teks",
  parameters: [{"name":"audio","required":false,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/transcribe", 'POST', values, cdn, ["audio"]);
  }
};
