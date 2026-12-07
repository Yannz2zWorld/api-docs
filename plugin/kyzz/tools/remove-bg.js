'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Remove Background",
  category: "Tools",
  path: "/api/tools/remove-bg",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Hapus background dari foto/gambar",
  parameters: [{"name":"file","required":false,"description":"link file (gambar / video / audio)"},{"name":"url","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/remove-bg", 'POST', values, cdn, ["file"]);
  }
};
