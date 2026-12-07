'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "TTS dracin",
  category: "Audio",
  path: "/api/audio/tts-id",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Text-to-speech Bahasa Indonesia dracin (laki & perempuan)",
  parameters: [{"name":"text","required":true,"example":"Halo semuanya, selamat datang di drama china!"},{"name":"voice","required":false,"example":"laki","description":"pilihan: laki, perempuan"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/audio/tts-id", 'GET', values, cdn);
  }
};
