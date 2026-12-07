'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NSFW Checker",
  category: "Tools",
  path: "/api/tools/cheknsfw",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Cek apakah gambar mengandung konten NSFW / 18+",
  parameters: [{"name":"file","required":true,"description":"link file (gambar / video / audio)"},{"name":"image","required":false,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/cheknsfw", 'POST', values, cdn, ["file","image"]);
  }
};
