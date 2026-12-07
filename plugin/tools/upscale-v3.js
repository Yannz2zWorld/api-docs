'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Upscale v2",
  category: "Tools",
  path: "/api/tools/upscale-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Perbesar resolusi & jernihkan gambar (Upscale x2) menggunakan Dezgo Real-ESRGAN AI",
  parameters: [{"name":"url","required":true,"example":"https://i.ibb.co/3sX8M8K/sample.jpg","description":"URL gambar yang ingin di-upscale"},{"name":"model","required":false,"example":"real_esrgan_x2plus","description":"Pilihan model upscaler Dezgo (default: real_esrgan_x2plus)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/v2/upscale", 'GET', values, cdn);
  }
};
