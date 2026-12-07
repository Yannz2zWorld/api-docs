'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sticker Meme Maker V2",
  category: "Maker",
  path: "/api/maker/smeme-v2",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Generator stiker meme dengan teks atas (text1) dan teks bawah (text2) (support media gambar/video/gif/webp)",
  parameters: [{"name":"media","required":false,"description":"link file (gambar / video / audio)"},{"name":"text1","required":false},{"name":"text2","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/maker/smeme", 'POST', values, cdn, ["media"]);
  }
};
