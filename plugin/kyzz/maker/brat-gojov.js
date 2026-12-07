'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Brat Gojo Video",
  category: "Maker",
  path: "/api/maker/brat-gojov",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generator animasi video/GIF teks Brat dengan template karakter Gojo Satoru",
  parameters: [{"name":"text","required":true,"example":"Nah, I'd win"},{"name":"format","required":false,"description":"pilihan: mp4, gif"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/maker/brat-gojov", 'GET', values, cdn);
  }
};
