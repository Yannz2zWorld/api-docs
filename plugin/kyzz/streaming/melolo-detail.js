'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Melolo Drama Detail",
  category: "Streaming",
  path: "/api/streaming/melolo/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan informasi lengkap drama Melolo beserta seluruh daftar episode dan video ID",
  parameters: [{"name":"book_id","required":false,"example":"7627845216648563765"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/melolo/detail", 'GET', values, cdn);
  }
};
