'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "CoolROM Game Download",
  category: "Games",
  path: "/api/game/coolrom/download",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan link direct download untuk ROM game dari CoolROM tanpa streaming file binary",
  parameters: [{"name":"url","required":true,"example":"https://m.coolrom.com/roms/psx/39123/Crash_Bandicoot.php"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/coolrom/download", 'GET', values, cdn);
  }
};
