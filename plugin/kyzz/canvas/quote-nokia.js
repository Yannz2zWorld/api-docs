'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Quote Nokia",
  category: "Canvas",
  path: "/api/canvas/quote-nokia",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar SMS bergaya Nokia jadul",
  parameters: [{"name":"message","required":true,"example":"Jangan pernah menyerah pada impianmu hanya karena prosesnya terasa lama dan melelahkan"},{"name":"sender","required":false,"example":"yannz"},{"name":"date","required":false},{"name":"time","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/quote-nokia", 'GET', values, cdn);
  }
};
