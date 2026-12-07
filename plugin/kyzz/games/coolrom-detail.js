'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "CoolROM Game Detail",
  category: "Games",
  path: "/api/game/coolrom/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail lengkap game retro dari CoolROM (file size, rating, screenshot, deskripsi)",
  parameters: [{"name":"url","required":true,"example":"https://m.coolrom.com/roms/psx/39123/Crash_Bandicoot.php"},{"name":"platform","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/coolrom/detail", 'GET', values, cdn);
  }
};
