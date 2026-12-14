'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Audio Transcribe",
  category: "Tools",
  path: "/api/tools/transcribe-v2",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Convert audio files to text using AI speech recognition.",
  parameters: [
    {name: "audio",required: false,description: "Audio file to transcribe"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/transcribe', 'POST', values, cdn);
  }
};
