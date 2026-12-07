'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "EXIF Metadata Reader",
  category: "Tools",
  path: "/api/tools/exif",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Membaca metadata gambar/foto lengkap (kamera, lokasi GPS, ISO, aperture, tanggal pemotretan, resolusi)",
  parameters: [{"name":"url","required":false,"example":"https://raw.githubusercontent.com/ianare/exif-samples/master/jpg/gps/DSCN0010.jpg"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/exif", 'GET', values, cdn);
  }
};
