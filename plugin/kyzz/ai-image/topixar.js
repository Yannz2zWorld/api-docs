'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "To Pixar",
  category: "Ai Image",
  path: "/api/ai-image/topixar",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Ubah gambar jadi animasi 3D Pixar",
  parameters: [{"name":"media","required":true,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/topixar", 'POST', values, cdn, ["media"]);
  }
};
