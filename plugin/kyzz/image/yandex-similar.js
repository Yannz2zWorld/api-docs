'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Yandex Similar Images",
  category: "Image",
  path: "/api/image/yandex/similar",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari gambar serupa / reverse image search dari URL gambar di Yandex",
  parameters: [{"name":"url","required":true,"example":"https://i.pinimg.com/474x/be/61/f9/be61f90308ce2c055419be9410269530.jpg"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/yandex/similar", 'GET', values, cdn);
  }
};
