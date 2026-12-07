'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HD Video Enhancer",
  category: "Tools",
  path: "/api/tools/hdvid",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Upscale dan enhance kualitas video hingga resolusi 4K menggunakan AI",
  parameters: [{"name":"video","required":false,"description":"link file (gambar / video / audio)"},{"name":"file","required":false,"description":"link file (gambar / video / audio)"},{"name":"resolution","required":false,"example":"4k"},{"name":"url","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/hdvid", 'POST', values, cdn, ["video","file"]);
  }
};
