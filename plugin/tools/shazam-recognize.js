'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Shazam Audio Recognition",
  category: "Tools",
  path: "/api/tools/shazam/recognize",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Identify any song by sound using Shazam audio fingerprint recognition (upload audio file).",
  parameters: [
    {name: "audio",required: true,description: "link file (gambar / audio)"},
    {name: "country",required: false,description: "Country enum: ID, US, GB, SG, MY, JP, AU, CA, DE, FR"},
    {name: "language",required: false,description: "Language enum: id-ID, en-US, ms-MY, ja-JP, zh-CN, de-DE, fr-FR"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/shazam/recognize', 'POST', values, cdn, ['audio']);
  }
};
