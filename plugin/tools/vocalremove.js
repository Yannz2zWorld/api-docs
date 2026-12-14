'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Vocal Remover",
  category: "Tools",
  path: "/api/tools/vocalremove",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Removes vocals from an audio file and returns vocal & instrumental audio tracks.",
  parameters: [
    {name: "audio",required: false,description: "Uploaded audio file"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/vocalremove', 'POST', values, cdn);
  }
};
