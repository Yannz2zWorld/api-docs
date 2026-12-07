'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake Call iOS",
  category: "Canvas",
  path: "/api/canvas/fake-call",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar fake incoming call ala iPhone",
  parameters: [{"name":"profile","required":false,"description":"link file (gambar / video / audio)"},{"name":"nama","required":true,"example":"my heart ❤️"},{"name":"durasi","required":true,"example":"01:00:39"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/fake-call", 'POST', values, cdn, ["profile"]);
  }
};
