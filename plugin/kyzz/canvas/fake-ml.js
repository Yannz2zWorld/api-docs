'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake ML Card",
  category: "Canvas",
  path: "/api/canvas/fake-ml",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat kartu rank Mobile Legends palsu",
  parameters: [{"name":"avatar","required":false,"example":"https://raw.githubusercontent.com/Ditzzx-vibecoder/Assets/main/Image/artworks-gWLRE6HyPH3DgVMG-ZFFxtg-t500x500.jpg"},{"name":"username","required":false,"example":"Ditzzx"},{"name":"rank","required":false,"example":"imo","description":"pilihan: epic, glory, gm, honor, imo, legend, mawi"},{"name":"border","required":false,"example":"11","description":"pilihan: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/fake-ml", 'GET', values, cdn);
  }
};
