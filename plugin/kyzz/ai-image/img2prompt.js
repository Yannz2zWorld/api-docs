'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Image to Prompt",
  category: "Ai Image",
  path: "/api/ai-image/img2prompt",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Analyze an uploaded image directly and generate its descriptive prompt",
  parameters: [{"name":"file","required":true,"description":"link file (gambar / video / audio)"},{"name":"image","required":false,"description":"link file (gambar / video / audio)"},{"name":"model","required":false,"description":"pilihan: flux, general, stable_diffusion"},{"name":"language","required":false,"description":"pilihan: en, id"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/img2prompt", 'POST', values, cdn, ["file","image"]);
  }
};
