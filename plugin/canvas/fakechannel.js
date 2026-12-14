'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "fake channel whatsapp",
  category: "Canvas",
  path: "/api/canvas/fakechannel",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin gambar fake channel whatsapp.",
  parameters: [
    { name: "name", required: true, description: "Nama" },
    { name: "followers", required: false, description: "followers" },
    { name: "created", required: false, description: "created" },
    { name: "reached", required: false, description: "reached" },
    { name: "description", required: false, description: "description" },
    { name: "clean", required: false, description: "clean" },
    { name: "profile", required: false, description: "profile" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/canvas/fakechannel", 'GET', values, cdn);
  }
};
