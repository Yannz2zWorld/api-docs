'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Spotify Card",
  category: "Canvas",
  path: "/api/canvas/card",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Buat card bergaya Spotify",
  parameters: [{"name":"cover","required":false,"description":"link file (gambar / video / audio)"},{"name":"title","required":true,"example":"a little piece of heaven"},{"name":"artist","required":false,"example":"Avenged sevenfold"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/card", 'POST', values, cdn, ["cover"]);
  }
};
