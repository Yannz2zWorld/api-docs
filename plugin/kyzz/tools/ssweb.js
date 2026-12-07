'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Website Screenshot V2",
  category: "Tools",
  path: "/api/tools/ssweb-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil screenshot sebuah website, pilih tampilan desktop/mobile/tablet",
  parameters: [{"name":"url","required":true,"example":"https://google.com"},{"name":"device","required":false,"example":"desktop","description":"pilihan: desktop, mobile, tablet"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/ssweb", 'GET', values, cdn);
  }
};
