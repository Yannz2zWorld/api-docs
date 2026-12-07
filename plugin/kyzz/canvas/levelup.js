'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Discord Rank Card",
  category: "Canvas",
  path: "/api/canvas/levelup",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Generator kartu Level / Rank gaya Discord (Canvacord/MEE6 style). Wajib upload file gambar avatar via multipart/form-data (POST file upload only)",
  parameters: [{"name":"avatar","required":false,"description":"link file (gambar / video / audio)"},{"name":"pp","required":false,"description":"link file (gambar / video / audio)"},{"name":"image","required":false,"description":"link file (gambar / video / audio)"},{"name":"file","required":false,"description":"link file (gambar / video / audio)"},{"name":"media","required":false,"description":"link file (gambar / video / audio)"},{"name":"background","required":false,"description":"link file (gambar / video / audio)"},{"name":"bg","required":false,"description":"link file (gambar / video / audio)"},{"name":"name","required":false,"example":"KYUU"},{"name":"tag","required":false,"example":"0001"},{"name":"status","required":false,"example":"online"},{"name":"rank","required":false,"example":"1"},{"name":"level","required":false,"example":"23"},{"name":"exp","required":false,"example":"7300"},{"name":"maxExp","required":false,"example":"10000"},{"name":"color","required":false,"example":"#5865f2"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/levelup", 'POST', values, cdn, ["avatar","pp","image","file","media","background","bg"]);
  }
};
