'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Reminder Quote",
  category: "Canvas",
  path: "/api/canvas/reminder",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar quote, bisa highlight kata tertentu pakai [kata]",
  parameters: [{"name":"text","required":true,"example":"Hidup itu hanya [satu] [kali] jadi berusahalah menjadi [orang] [yang] [baik]"},{"name":"author","required":false,"example":"yannz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/reminder", 'GET', values, cdn);
  }
};
