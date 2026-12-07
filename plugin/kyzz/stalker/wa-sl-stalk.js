'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WhatsApp Channel Stalker",
  category: "Stalker",
  path: "/api/stalker/wa-sl-stalk",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil informasi WhatsApp Channel (Nama, Deskripsi, Gambar)",
  parameters: [{"name":"url","required":true,"example":"https://whatsapp.com/channel/0029Vb8cslf8aKvEpFOaMC0m"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/wa-sl-stalk", 'GET', values, cdn);
  }
};
