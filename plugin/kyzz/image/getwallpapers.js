'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "GetWallpapers Collection",
  category: "Image",
  path: "/api/image/getwallpapers",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil kumpulan wallpaper HD/4K dari GetWallpapers berdasarkan pilihan koleksi",
  parameters: [{"name":"collection","required":false,"example":"anime-girls-wallpapers","description":"pilihan: anime-girls-wallpapers, anime-hd-wallpapers, cool-anime-wallpapers, naruto-hd-wallpapers, cyberpunk-wallpapers, 4k-wallpaper-pc, 4k-anime-wallpapers, dark-aesthetic-wallpapers, japanese-desktop-wallpaper, supercar-wallpapers, gaming-wallpapers-4k"},{"name":"limit","required":false,"example":"30"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/getwallpapers", 'GET', values, cdn);
  }
};
