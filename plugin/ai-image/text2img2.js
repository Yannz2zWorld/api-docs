'use strict';
const { proxyKyzz } = require('../../lib/kyzzProxy');
const { makeImage } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Text to Image 2",
  category: "Ai Image",
  path: "/api/ai-image/text2img2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generate gambar dari teks prompt menggunakan Pixelbin AI (nanoBanana)",
  parameters: [{"name":"prompt","required":true,"example":"a cute cyberpunk kitten in neon city, 8k resolution"},{"name":"ratio","required":false,"example":"1:1","description":"pilihan: 1:1, 16:9, 9:16, 4:3, 3:4"}],
  async run({ values, cdn }) {
    try {
      return await proxyKyzz("/api/ai-image/text2img2", 'GET', values, cdn);
    } catch (error) {
      // input salah tetap dikasih tau, selain itu pindah ke api-cloud
      if (error && error.statusCode === 400) throw error;
      return makeImage(values.prompt, cdn);
    }
  }
};
