'use strict';
const { proxyAnabot } = require('../../lib/anabotProxy');

module.exports = {
  name: "Play Music (Status)",
  category: "Downloader",
  path: "/api/downloader/playmusic/status",
  method: 'GET',
  premium: false,
  source: 'anabot',
  description: "Cek status Play Music dari taskId. Kalau udah selesai, link musiknya ada di hasil.",
  parameters: [
    {name: "id", required: true, description: "taskId dari /api/downloader/playmusic"}
  ],
  async run({ values, cdn }) {
    return proxyAnabot('/api/download/status', 'GET', values, cdn);
  }
};
