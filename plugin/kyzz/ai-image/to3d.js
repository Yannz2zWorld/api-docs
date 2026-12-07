'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "To 3D",
  category: "Ai Image",
  path: "/api/ai-image/to3d",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Ubah gambar jadi gaya render 3D",
  parameters: [{"name":"media","required":true,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/to3d", 'POST', values, cdn, ["media"]);
  }
};
