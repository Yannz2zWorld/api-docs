'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake IG Note",
  category: "Canvas",
  path: "/api/canvas/fakenoteig",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Buat fake IG note dengan teks dan avatar custom",
  parameters: [{"name":"avatar","required":false,"description":"link file (gambar / video / audio)"},{"name":"message","required":true},{"name":"name","required":true}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/fakenoteig", 'POST', values, cdn, ["avatar"]);
  }
};
