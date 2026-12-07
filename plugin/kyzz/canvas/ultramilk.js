'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Canvas Ultra Milk",
  category: "Canvas",
  path: "/api/canvas/ultramilk",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Hapus background foto lalu tempelkan ke kemasan susu Ultra Milk sesuai varian rasa (upload foto 'image' via POST multipart/form-data atau kirim URL 'image')",
  parameters: [{"name":"image","required":false,"description":"link file (gambar / video / audio)"},{"name":"flavor","required":false,"example":"taro","description":"pilihan: taro, matcha, strawberry, moka, original"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/ultramilk", 'POST', values, cdn, ["image"]);
  }
};
