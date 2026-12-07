'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Obfuscate Lua",
  category: "Tools",
  path: "/api/tools/obf-lua",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Obfuscate source code Lua menggunakan luaobfuscator.com (Level: low, medium, high)",
  parameters: [{"name":"file","required":false,"description":"link file (gambar / video / audio)"},{"name":"code","required":true,"example":"print(\"hello world\")"},{"name":"level","required":false,"example":"medium","description":"pilihan: low, medium, high"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/obf-lua", 'POST', values, cdn, ["file"]);
  }
};
