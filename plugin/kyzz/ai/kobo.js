'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kobo Kanaeru AI",
  category: "Ai",
  path: "/api/ai/kobo",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ngobrol sama Kobo Kanaeru, VTuber Hololive Indonesia gen 3 yang chaos dan lovable. Session persistent otomatis",
  parameters: [{"name":"message","required":true,"example":"Kobo lagi ngapain?"},{"name":"session","required":false,"example":"my-session-1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/kobo", 'GET', values, cdn);
  }
};
