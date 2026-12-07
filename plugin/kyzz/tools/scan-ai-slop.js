'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Scan AI Slop",
  category: "Tools",
  path: "/api/tools/scan-ai-slop",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Analisa foto, video, atau audio dari URL publik untuk mendeteksi konten buatan AI (AI slop / AI-generated / deepfake) beserta model generatornya via HiveDetect AI",
  parameters: [{"name":"url","required":true,"example":"https://raw.githubusercontent.com/ianare/exif-samples/master/jpg/gps/DSCN0010.jpg"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/scan-ai-slop", 'GET', values, cdn);
  }
};
