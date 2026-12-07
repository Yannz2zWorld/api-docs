'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "To Sketch",
  category: "Ai Image",
  path: "/api/ai-image/tosketch",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Ubah gambar jadi sketsa pensil",
  parameters: [{"name":"media","required":true,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/tosketch", 'POST', values, cdn, ["media"]);
  }
};
