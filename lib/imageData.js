'use strict';
// Membaca gambar yang dikirim browser sebagai data URL (data:image/jpeg;base64,...).
// Jenis gambar dicek dari isi file, bukan dari teks yang dikirim browser.
const MAXIMUM_IMAGE_BYTES = 1024 * 1024;

function detectImageType(imageBuffer) {
  if (imageBuffer.length > 3 && imageBuffer[0] === 0xff && imageBuffer[1] === 0xd8 && imageBuffer[2] === 0xff) return 'image/jpeg';
  if (imageBuffer.length > 8 && imageBuffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (imageBuffer.length > 12 && imageBuffer.subarray(0, 4).toString('latin1') === 'RIFF' && imageBuffer.subarray(8, 12).toString('latin1') === 'WEBP') return 'image/webp';
  return '';
}

// Hasil: { mime, data } atau { problem: 'pesan' }.
function readImageDataUrl(dataUrl) {
  const match = /^data:image\/(?:jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || ''));
  if (!match) return { problem: 'Gambarnya nggak kebaca. Pakai JPG, PNG atau WebP ya.' };
  const imageBuffer = Buffer.from(match[1], 'base64');
  if (!imageBuffer.length) return { problem: 'Gambarnya kosong.' };
  if (imageBuffer.length > MAXIMUM_IMAGE_BYTES) return { problem: 'Gambarnya kegedean, maksimal 1 MB.' };
  const mime = detectImageType(imageBuffer);
  if (!mime) return { problem: 'File ini bukan gambar JPG, PNG atau WebP.' };
  return { mime, data: imageBuffer };
}

module.exports = { readImageDataUrl, MAXIMUM_IMAGE_BYTES };
