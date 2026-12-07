'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Code Beautifier / Formatter",
  category: "Tools",
  path: "/api/tools/code-beautify",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Merapikan format kode yang berantakan (mendukung JSON, HTML, CSS, JavaScript)",
  parameters: [{"name":"file","required":false,"description":"link file (gambar / video / audio)"},{"name":"code","required":true,"example":"{\"name\":\"yannz\",\"status\":true}"},{"name":"type","required":false,"example":"json","description":"pilihan: json, js, html, css, auto"},{"name":"lang","required":false},{"name":"indent","required":false},{"name":"indent_size","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/code-beautify", 'POST', values, cdn, ["file"]);
  }
};
