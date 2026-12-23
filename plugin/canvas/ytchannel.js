'use strict';
const { readChannel, drawYoutubeChannel } = require('../../lib/youtubeChannel');

module.exports = {
  name: 'YouTube Channel',
  category: 'Canvas',
  path: '/api/canvas/ytchannel',
  method: 'GET',
  premium: false,
  description: 'Gambar halaman channel YouTube versi desktop, lengkap dengan 4 video terbaru.',
  parameters: [
    { name: 'username', required: true, example: '@Yannz2z', description: 'username atau link channel' },
    { name: 'description', required: false, example: 'only people lewat', description: 'ganti deskripsi di gambar' },
    { name: 'theme', required: false, example: 'dark', description: 'dark atau light' },
    { name: 'banner', required: false, description: 'link gambar banner' }
  ],
  async run({ values, cdn }) {
    const channel = await readChannel(values.username);
    const description = String(values.description || '').replace(/\s+/g, ' ').trim().slice(0, 500);
    if (description) channel.description = description;
    const imageBuffer = await drawYoutubeChannel(channel, { theme: String(values.theme || '').toLowerCase(), bannerLink: values.banner });
    const uploaded = await cdn.uploadBuffer(imageBuffer, 'ytchannel.jpg', 'image/jpeg');
    return { url: uploaded.url, name: channel.name, username: channel.handle, stats: channel.labels.find((label) => !label.startsWith('@')) || '' };
  }
};
