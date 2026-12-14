'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "PVM Lua Obfuscator",
  category: "Tools",
  path: "/api/tools/pvm",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Protects and obfuscates Lua scripts using the Prometheus Virtual Machine (PVM) engine.",
  parameters: [
    {name: "code",required: true,description: "Lua script source code or upload a .lua file"},
    {name: "preset",required: false,example: "Minify",description: "Obfuscation strength preset (default: VeryMax)"},
    {name: "luaVersion",required: false,example: "Lua51",description: "Target Lua environment: Lua51 or LuaU (default: LuaU)"},
    {name: "prettyPrint",required: false,description: "Format output with indentation (default: false)"},
    {name: "seed",required: false,description: "Custom seed number 1..2147483646 (default: random)"},
    {name: "filename",required: false,description: "Virtual filename passed to compiler (default: script.lua)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/pvm', 'POST', values, cdn);
  }
};
