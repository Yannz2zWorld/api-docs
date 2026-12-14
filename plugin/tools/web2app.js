'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Web2App APK & Project Builder",
  category: "Tools",
  path: "/api/tools/web2app",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Build an Android WebView APK and complete ready-to-build Android Studio project from any website URL with custom launcher icon.",
  parameters: [
    {name: "url",required: true,description: "Website URL to convert (e.g. https://example.com)"},
    {name: "icon",required: false,description: "Custom launcher icon image file (PNG/JPEG multipart upload)"},
    {name: "name",required: false,description: "App name (default: derived from URL)"},
    {name: "package",required: false,description: "Android package name (e.g. com.example.app)"},
    {name: "version",required: false,description: "Version name (default: 1.0.0)"},
    {name: "version_code",required: false,description: "Version code integer (default: 1)"},
    {name: "allow_http",required: false,description: "Allow plain HTTP URLs (default: false)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/web2app', 'POST', values, cdn);
  }
};
