'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Brat Video v2 V2",
  category: "Maker",
  path: "/api/maker/bratvid-v2-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generator animasi video/GIF teks Brat v2 60FPS per kata (pilihan tema: white, black, green, pink)",
  parameters: [{"name":"text","required":true,"example":"BIG MONEY NEVER COMES CLEAN 💸💸"},{"name":"theme","required":false,"description":"pilihan: white, black, green, pink"},{"name":"format","required":false,"description":"pilihan: mp4, gif"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/maker/bratvid-v2", 'GET', values, cdn);
  }
};
