'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Qc Maker V2",
  category: "Maker",
  path: "/api/maker/qc-v2",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Generator gambar quote pesan dengan avatar pengirim dan bubble teks.",
  parameters: [{"name":"media","required":false,"description":"link file (gambar / video / audio)"},{"name":"text","required":true},{"name":"name","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/maker/qc", 'POST', values, cdn, ["media"]);
  }
};
