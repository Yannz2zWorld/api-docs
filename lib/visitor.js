'use strict';
// IP dan lokasi pengunjung dari header Vercel (atau Cloudflare kalau domain lewat proxy Cloudflare).
// Vercel dan Cloudflare yang mengisi header ini, bukan browser, jadi tidak bisa dipalsukan pengunjung.

function readHeader(request, headerName) {
  const headerValue = request.get(headerName);
  return headerValue ? String(headerValue).trim() : '';
}

function readVisitorIp(request) {
  const cloudflareIp = readHeader(request, 'cf-connecting-ip');
  if (cloudflareIp) return cloudflareIp.slice(0, 45);
  const forwardedIp = readHeader(request, 'x-forwarded-for').split(',')[0].trim();
  const fallbackIp = String(request.ip || '').replace(/^::ffff:/, '');
  return (forwardedIp || readHeader(request, 'x-real-ip') || fallbackIp).slice(0, 45);
}

function decodeHeaderText(headerValue) {
  try {
    return decodeURIComponent(headerValue);
  } catch {
    return headerValue;
  }
}

function readVisitor(request) {
  const countryCode = (readHeader(request, 'x-vercel-ip-country') || readHeader(request, 'cf-ipcountry')).toUpperCase();
  return {
    ip: readVisitorIp(request),
    country: /^[A-Z]{2}$/.test(countryCode) && countryCode !== 'XX' ? countryCode : '',
    region: decodeHeaderText(readHeader(request, 'x-vercel-ip-country-region')).slice(0, 60),
    city: decodeHeaderText(readHeader(request, 'x-vercel-ip-city')).slice(0, 60)
  };
}

module.exports = { readVisitor, readVisitorIp };
