'use strict';
const { proxyAnabot } = require('../../lib/anabotProxy');

module.exports = {
  name: "Play Music",
  category: "Downloader",
  path: "/api/downloader/playmusic",
  method: 'GET',
  premium: false,
  source: 'anabot',
  description: "Cari lagu lalu siapin file musiknya. Hasilnya taskId: cek pakai /api/downloader/playmusic/status sampai statusnya selesai.",
  parameters: [
    {name: "query", required: true, example: "komang", description: "Judul lagu"}
  ],
  async run({ values, cdn }) {
    return proxyAnabot('/api/download/playmusic', 'GET', values, cdn);
  }
};
