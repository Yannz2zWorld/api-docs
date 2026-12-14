'use strict';
const { proxySiputzx } = require('../../lib/siputzxProxy');

module.exports = {
  name: "SoundCloud Search",
  category: "Search",
  path: "/api/search/soundcloud-v3",
  method: 'GET',
  premium: false,
  source: 'siputzx',
  description: "Cari lagu di SoundCloud.",
  parameters: [
    {name: "query", required: true, example: "sisa rasa", description: "Judul lagu"}
  ],
  async run({ values, cdn }) {
    return proxySiputzx('/api/s/soundcloud', 'GET', values, cdn);
  }
};
