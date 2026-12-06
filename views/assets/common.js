'use strict';
// Fungsi bersama semua halaman: request ke server, kartu info (IP, lokasi, baterai, koneksi),
// kirim info terakhir ke server untuk Dev Panel, toast, dan logout.
window.YannApi = (function () {
  async function request(url, options) {
    const requestOptions = Object.assign({ credentials: 'same-origin', headers: {} }, options || {});
    if (requestOptions.body && typeof requestOptions.body !== 'string') {
      requestOptions.headers['Content-Type'] = 'application/json';
      requestOptions.body = JSON.stringify(requestOptions.body);
    }
    let serverResponse;
    try {
      serverResponse = await fetch(url, requestOptions);
    } catch {
      return { ok: false, status: 0, data: { message: 'Tidak bisa terhubung ke server. Cek internet kamu.' } };
    }
    const responseData = await serverResponse.json().catch(() => ({ message: `Server menjawab ${serverResponse.status}.` }));
    return { ok: serverResponse.ok, status: serverResponse.status, data: responseData };
  }

  function escapeText(value) {
    return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  }

  function countryName(countryCode) {
    if (!countryCode) return '';
    try {
      return new Intl.DisplayNames(['id'], { type: 'region' }).of(countryCode) || countryCode;
    } catch {
      return countryCode;
    }
  }

  function locationText(visitor) {
    if (!visitor || !visitor.country) return 'Tidak diketahui';
    return [visitor.city, visitor.region, countryName(visitor.country)].filter(Boolean).join(', ');
  }

  function formatTime(timeValue) {
    if (!timeValue) return '-';
    const date = new Date(timeValue);
    if (Number.isNaN(date.getTime())) return '-';
    return date.toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  function timeAgo(timeValue) {
    if (!timeValue) return '-';
    const secondsAgo = Math.max(0, Math.round((Date.now() - new Date(timeValue).getTime()) / 1000));
    if (secondsAgo < 60) return 'baru saja';
    if (secondsAgo < 3600) return `${Math.floor(secondsAgo / 60)} menit lalu`;
    if (secondsAgo < 86400) return `${Math.floor(secondsAgo / 3600)} jam lalu`;
    return `${Math.floor(secondsAgo / 86400)} hari lalu`;
  }

  // Baterai hanya tersedia di Chrome/Edge/Android. Hasil: { level 0-100, charging } atau null.
  let batteryManager = null;
  async function readBattery() {
    try {
      if (!batteryManager && navigator.getBattery) batteryManager = await navigator.getBattery();
      if (!batteryManager) return null;
      return { level: Math.round(batteryManager.level * 100), charging: batteryManager.charging };
    } catch {
      return null;
    }
  }

  function batteryText(battery) {
    if (!battery) return 'Tidak didukung';
    return `${battery.level}%${battery.charging ? ' · Mengisi' : ''}`;
  }

  function connectionText() {
    const connection = navigator.connection;
    if (!navigator.onLine) return 'Offline';
    if (!connection) return 'Online';
    if (connection.type === 'wifi') return 'Wi-Fi';
    if (connection.type === 'cellular') return `Seluler${connection.effectiveType ? ' · ' + connection.effectiveType.toUpperCase() : ''}`;
    return connection.effectiveType ? connection.effectiveType.toUpperCase() : 'Online';
  }

  // Kartu IP / Lokasi / Baterai / Koneksi. Baterai dan koneksi diperbarui otomatis.
  async function renderInfoCards(containerElement) {
    if (!containerElement) return;
    containerElement.className = 'info-cards';
    containerElement.innerHTML = `
      <div class="glass info-card"><div class="info-label">IP</div><div class="info-value" data-info="ip">…</div></div>
      <div class="glass info-card"><div class="info-label">Lokasi</div><div class="info-value" data-info="location">…</div></div>
      <div class="glass info-card"><div class="info-label">Baterai</div><div class="info-value" data-info="battery">…</div><div class="battery-bar"><div class="battery-fill" data-info="battery-fill"></div></div></div>
      <div class="glass info-card"><div class="info-label">Koneksi</div><div class="info-value" data-info="connection">…</div></div>`;
    const findPart = (partName) => containerElement.querySelector(`[data-info="${partName}"]`);

    const visitorResult = await request('/account/visitor');
    const visitor = visitorResult.ok ? visitorResult.data.visitor : null;
    findPart('ip').textContent = visitor && visitor.ip ? visitor.ip : 'Tidak diketahui';
    findPart('location').textContent = locationText(visitor);

    async function refreshBattery() {
      const battery = await readBattery();
      findPart('battery').textContent = batteryText(battery);
      const batteryFill = findPart('battery-fill');
      batteryFill.style.width = battery ? `${battery.level}%` : '0';
      batteryFill.className = 'battery-fill' + (battery && battery.level <= 20 ? ' low' : battery && battery.level <= 50 ? ' medium' : '');
    }
    function refreshConnection() {
      findPart('connection').textContent = connectionText();
    }
    await refreshBattery();
    refreshConnection();
    setInterval(refreshBattery, 30000);
    window.addEventListener('online', refreshConnection);
    window.addEventListener('offline', refreshConnection);
    if (navigator.connection) navigator.connection.addEventListener('change', refreshConnection);
  }

  // Simpan IP/lokasi/baterai terakhir ke server (untuk Dev Panel), sekarang lalu tiap 2 menit.
  function startPresence() {
    async function sendPresence() {
      if (document.visibilityState === 'hidden') return;
      await request('/account/presence', { method: 'POST', body: { battery: await readBattery() } });
    }
    sendPresence();
    setInterval(sendPresence, 120000);
  }

  let toastTimer = null;
  function showToast(messageText) {
    let toastElement = document.querySelector('.toast');
    if (!toastElement) {
      toastElement = document.createElement('div');
      toastElement.className = 'toast glass';
      toastElement.setAttribute('role', 'status');
      document.body.appendChild(toastElement);
    }
    toastElement.textContent = messageText;
    toastElement.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastElement.hidden = true; }, 2600);
  }

  async function logout() {
    const logoutResult = await request('/auth/logout', { method: 'POST' });
    if (!logoutResult.ok) return showToast(logoutResult.data.message || 'Logout gagal.');
    location.href = '/';
  }

  // Navigasi atas: tampilkan "Dev Panel" untuk developer, sambungkan tombol logout.
  async function setupTopbar() {
    const logoutButton = document.querySelector('[data-action="logout"]');
    if (logoutButton) logoutButton.addEventListener('click', logout);
    const meResult = await request('/account/me');
    const account = meResult.ok ? meResult.data.user : null;
    const panelLink = document.querySelector('[data-link="panel"]');
    if (panelLink) panelLink.hidden = !(account && account.isOwner);
    const homeLink = document.querySelector('[data-link="home"]');
    const loginLink = document.querySelector('[data-link="login"]');
    if (homeLink) homeLink.hidden = !account;
    if (logoutButton) logoutButton.hidden = !account;
    if (loginLink) loginLink.hidden = Boolean(account);
    return account;
  }

  async function showAnnouncement(containerElement) {
    if (!containerElement) return;
    const announcementResult = await request('/account/announcement');
    const announcement = announcementResult.ok ? announcementResult.data.announcement : null;
    if (!announcement || !announcement.message) return;
    containerElement.innerHTML = `<div class="info-label">Pengumuman</div><div>${escapeText(announcement.message)}</div>`;
    containerElement.hidden = false;
  }

  return {
    request, escapeText, countryName, locationText, formatTime, timeAgo, readBattery, batteryText,
    renderInfoCards, startPresence, showToast, logout, setupTopbar, showAnnouncement
  };
})();
