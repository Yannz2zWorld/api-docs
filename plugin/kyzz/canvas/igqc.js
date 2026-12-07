'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "IG Quote Chat",
  category: "Canvas",
  path: "/api/canvas/igqc",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar quote chat ala IG DM, bisa teks aja atau teks + gambar",
  parameters: [{"name":"image","required":false,"description":"link file (gambar / video / audio)"},{"name":"text","required":true,"example":"Halo apa kabar"},{"name":"time","required":false,"example":"SAB 15.28"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/igqc", 'POST', values, cdn, ["image"]);
  }
};
