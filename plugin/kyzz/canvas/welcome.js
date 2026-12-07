'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Welcome Card",
  category: "Canvas",
  path: "/api/canvas/welcome",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Buat kartu ucapan Selamat Datang / Welcome Card",
  parameters: [{"name":"pp","required":true,"description":"link file (gambar / video / audio)"},{"name":"background","required":false,"description":"link file (gambar / video / audio)"},{"name":"name","required":false,"example":"KYUU"},{"name":"group","required":false,"example":"KYZZ COMMUNITY"},{"name":"member","required":false,"example":"1234"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/welcome", 'POST', values, cdn, ["pp","background"]);
  }
};
