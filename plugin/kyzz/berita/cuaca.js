'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Prakiraan Cuaca BMKG",
  category: "Berita",
  path: "/api/news/cuaca",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari informasi prakiraan cuaca berdasarkan nama kota/wilayah dari BMKG",
  parameters: [{"name":"kota","required":true,"example":"Jakarta"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/cuaca", 'GET', values, cdn);
  }
};
