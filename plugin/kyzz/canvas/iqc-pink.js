'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "IQC Pink",
  category: "Canvas",
  path: "/api/canvas/iqc-pink",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar chat bubble iPhone tema pink",
  parameters: [{"name":"text","required":false},{"name":"time","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/iqc-pink", 'GET', values, cdn);
  }
};
