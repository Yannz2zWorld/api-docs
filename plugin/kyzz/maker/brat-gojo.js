'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Brat Gojo Image",
  category: "Maker",
  path: "/api/maker/brat-gojo",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generator gambar meme teks Brat dengan template karakter Gojo Satoru",
  parameters: [{"name":"text","required":true,"example":"Nah, I'd win"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/maker/brat-gojo", 'GET', values, cdn);
  }
};
