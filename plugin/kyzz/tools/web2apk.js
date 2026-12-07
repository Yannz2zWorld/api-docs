'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Web to APK",
  category: "Tools",
  path: "/api/tools/web2apk",
  method: 'POST',
  premium: true,
  source: 'kyzz',
  description: "Konversi website menjadi file APK Android.",
  parameters: [{"name":"icon","required":false,"description":"link file (gambar / video / audio)"},{"name":"url","required":true,"example":"https://example.com"},{"name":"app_name","required":false,"example":"KyzzApis"},{"name":"version_name","required":false},{"name":"version_code","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/web2apk", 'POST', values, cdn, ["icon"]);
  }
};
