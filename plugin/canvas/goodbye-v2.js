'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Goodbye Card",
  category: "Canvas",
  path: "/api/canvas/goodbye-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin gambar Goodbye Card.",
  parameters: [
    { name: "format", required: false, description: "format" },
    { name: "name", required: true, description: "Nama" },
    { name: "group", required: false, description: "group" },
    { name: "count", required: false, description: "count" },
    { name: "msg", required: false, description: "msg" },
    { name: "color", required: false, description: "color" },
    { name: "color2", required: false, description: "color2" },
    { name: "bgcolor", required: false, description: "bgcolor" },
    { name: "card", required: false, description: "card" },
    { name: "text", required: false, description: "Teks" },
    { name: "avatar", required: false, description: "avatar" },
    { name: "bg", required: false, description: "bg" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/canvas/goodbye", 'GET', values, cdn);
  }
};
