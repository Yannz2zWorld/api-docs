'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Yandex Image Trending",
  category: "Image",
  path: "/api/image/yandex/trending",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil topik pencarian gambar populer / trending di beranda Yandex Images",
  parameters: [{"name":"limit","required":false,"example":"20"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/yandex/trending", 'GET', values, cdn);
  }
};
