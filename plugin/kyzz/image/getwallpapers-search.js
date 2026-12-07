'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "GetWallpapers Search",
  category: "Image",
  path: "/api/image/getwallpapers/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari koleksi wallpaper di GetWallpapers berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"anime"},{"name":"limit","required":false,"example":"20"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/getwallpapers/search", 'GET', values, cdn);
  }
};
