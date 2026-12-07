'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "JavaScript Obfuscator",
  category: "Tools",
  path: "/api/tools/js-obfuscator",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Mengacak & mengamankan kode JavaScript agar sulit dibaca dan di-reverse engineer",
  parameters: [{"name":"file","required":false,"description":"link file (gambar / video / audio)"},{"name":"code","required":true,"example":"console.log(\"Hello world\");"},{"name":"level","required":false,"example":"medium","description":"pilihan: low, medium, high"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/js-obfuscator", 'POST', values, cdn, ["file"]);
  }
};
