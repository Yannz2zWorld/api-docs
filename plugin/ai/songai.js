'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Song AI (SongSynth)",
  category: "Ai",
  path: "/api/ai/songai",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate complete songs with AI vocals, music, cover image, and timed lyrics using asynchronous task_id.",
  parameters: [
    {name: "prompt",required: false,description: "Song lyrics or prompt text (required when creating new song)"},
    {name: "task_id",required: false,description: "Task ID to check status"},
    {name: "title",required: false,description: "Title of the song"},
    {name: "style",required: false,example: "pop",description: "Music style / genre"},
    {name: "gender",required: false,example: "male",description: "Vocal gender"},
    {name: "recordingStyle",required: false,example: "studio",description: "Recording style"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/songai', 'GET', values, cdn);
  }
};
