'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WhatsApp Quote Card",
  category: "Canvas",
  path: "/api/canvas/qcwa",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Buat gelembung chat WhatsApp custom dengan avatar, nomor, nama, tag",
  parameters: [{"name":"avatar","required":false,"description":"link file (gambar / video / audio)"},{"name":"text","required":true,"example":"Perkenalkan ini tuh my gwh mbg ya 🌹"},{"name":"username","required":false,"example":"~ Someone"},{"name":"phone","required":false},{"name":"tag","required":false},{"name":"mode","required":false,"example":"dark","description":"pilihan: dark, light"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/qcwa", 'POST', values, cdn, ["avatar"]);
  }
};
