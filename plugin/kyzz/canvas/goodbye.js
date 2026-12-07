'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Goodbye Card",
  category: "Canvas",
  path: "/api/canvas/goodbye",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Buat kartu ucapan Selamat Tinggal / Goodbye Card",
  parameters: [{"name":"pp","required":true,"description":"link file (gambar / video / audio)"},{"name":"background","required":false,"description":"link file (gambar / video / audio)"},{"name":"name","required":false,"example":"KYUU"},{"name":"group","required":false,"example":"KYZZ COMMUNITY"},{"name":"member","required":false,"example":"1233"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/goodbye", 'POST', values, cdn, ["pp","background"]);
  }
};
