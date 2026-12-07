'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "TTS Character Voice",
  category: "Audio",
  path: "/api/audio/tts",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Text-to-speech pakai suara karakter (anime, tokoh publik, dll)",
  parameters: [{"name":"text","required":true,"example":"Hello everyone, how are you today?"},{"name":"voice","required":false,"example":"miku","description":"pilihan: miku, nahida, nami, ana, optimus_prime, goku, taylor_swift, elon_musk, mickey_mouse, kendrick_lamar, angela_adkinsh, eminem"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/audio/tts", 'GET', values, cdn);
  }
};
