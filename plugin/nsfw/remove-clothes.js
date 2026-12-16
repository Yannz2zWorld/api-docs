'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Remove Clothes",
  category: "Nsfw",
  path: "/api/nsfw/remove-clothes",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Proses foto dari link jadi versi tanpa busana (hasil berupa gambar).",
  parameters: [
    { name: "image", required: true, description: "Link gambar yang diproses" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/ai/remove-clothes", 'GET', values, cdn);
  }
};
