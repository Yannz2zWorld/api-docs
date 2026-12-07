'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NovelBin List",
  category: "Novel",
  path: "/api/novel/novelbin/list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil daftar novel dari NovelBin (popular, latest, completed)",
  parameters: [{"name":"type","required":false,"example":"popular","description":"pilihan: popular, latest, completed"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/novelbin/list", 'GET', values, cdn);
  }
};
