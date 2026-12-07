'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Random Public Image",
  category: "Image",
  path: "/api/image/random",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil gambar anime random dari waifu.pics, nekos.best, atau nekobot.xyz",
  parameters: [{"name":"provider","required":false},{"name":"category","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/random", 'GET', values, cdn);
  }
};
