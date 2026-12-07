'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Smeme",
  category: "Maker",
  path: "/api/maker/smeme-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generate classic meme image with top and bottom text",
  parameters: [{"name":"image","required":true,"example":"https://raw.githubusercontent.com/SaurusAraAra/mentahan/refs/heads/main/images/kucing_megang_bunga.jpg","description":"URL gambar yang dijadikan meme"},{"name":"top","required":true,"example":"For","description":"Teks bagian atas meme"},{"name":"bottom","required":true,"example":"you","description":"Teks bagian bawah meme"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/smeme", 'GET', values, cdn);
  }
};
