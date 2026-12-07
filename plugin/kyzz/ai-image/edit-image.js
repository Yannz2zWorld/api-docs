'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AI Image Editor",
  category: "Ai Image",
  path: "/api/ai-image/edit-image",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Edit gambar dengan Gemini AI menggunakan prompt bebas & dukungan multi-foto (addfile)",
  parameters: [{"name":"media","required":false,"description":"link file (gambar / video / audio)"},{"name":"prompt","required":true,"example":"Ubah gambar menjadi cyberpunk berlatar malam hari"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/edit-image", 'POST', values, cdn, ["media"]);
  }
};
