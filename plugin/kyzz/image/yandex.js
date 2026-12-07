'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Yandex Image Search",
  category: "Image",
  path: "/api/image/yandex",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari gambar berkualitas tinggi dari Yandex Images",
  parameters: [{"name":"query","required":true,"example":"anime girl"},{"name":"limit","required":false,"example":"20"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/yandex", 'GET', values, cdn);
  }
};
