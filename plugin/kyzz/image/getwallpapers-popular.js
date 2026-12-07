'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "GetWallpapers Popular Collections",
  category: "Image",
  path: "/api/image/getwallpapers/popular",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar koleksi wallpaper terpopuler dari beranda GetWallpapers",
  parameters: [{"name":"limit","required":false,"example":"30"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/getwallpapers/popular", 'GET', values, cdn);
  }
};
