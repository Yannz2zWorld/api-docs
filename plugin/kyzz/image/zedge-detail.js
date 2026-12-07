'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Zedge Wallpaper Detail",
  category: "Image",
  path: "/api/image/zedge/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail lengkap wallpaper Zedge berdasarkan ID atau link wallpaper",
  parameters: [{"name":"id","required":true,"example":"035cf0df-578d-424f-b5b2-f59f4732d2ce"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/zedge/detail", 'GET', values, cdn);
  }
};
