'use strict';
const { proxySomerandom } = require('../../lib/somerandomProxy');

module.exports = {
  name: "YouTube Comment",
  category: "Canvas",
  path: "/api/canvas/youtube-comment",
  method: 'GET',
  premium: false,
  source: 'somerandom',
  description: "Bikin gambar komentar YouTube palsu dari teks, nama, dan foto profil.",
  parameters: [
    {name: "comment", required: true, example: "keren banget", description: "Isi komentar"},
    {name: "username", required: true, example: "Yann", description: "Nama"},
    {name: "avatar", required: true, example: "https://httpbin.org/image/jpeg", description: "Link foto profil"}
  ],
  async run({ values, cdn }) {
    return proxySomerandom('/canvas/misc/youtube-comment', 'GET', values, cdn);
  }
};
