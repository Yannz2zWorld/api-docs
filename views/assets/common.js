'use strict';
// Fungsi bareng semua halaman: request, kartu info (IP, lokasi, baterai, koneksi),
// presence buat Dev Panel, toast, logout, animasi masuk.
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
      return { ok: false, status: 0, data: { message: 'Nggak bisa nyambung ke server. Cek internet kamu ya.' } };
    }
    const responseData = await serverResponse.json().catch(() => ({ message: `Server lagi error (${serverResponse.status}). Coba lagi ya.` }));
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
    if (!visitor || !visitor.country) return 'Nggak ketahuan';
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

  // baterai cuma ada di Chrome/Edge/Android -> { level 0-100, charging } atau null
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
    if (!battery) return 'Nggak didukung';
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

  // kartu IP / lokasi / baterai / koneksi, baterai & koneksi update sendiri
  async function renderInfoCards(containerElement) {
    if (!containerElement) return;
    containerElement.className = 'info-cards';
    containerElement.innerHTML = `
      <div class="card info-card"><div class="info-label">IP</div><div class="info-value" data-info="ip">…</div></div>
      <div class="card info-card"><div class="info-label">Lokasi</div><div class="info-value" data-info="location">…</div></div>
      <div class="card info-card"><div class="info-label">Baterai</div><div class="info-value" data-info="battery">…</div><div class="battery-bar"><div class="battery-fill" data-info="battery-fill"></div></div></div>
      <div class="card info-card"><div class="info-label">Koneksi</div><div class="info-value" data-info="connection">…</div></div>`;
    const findPart = (partName) => containerElement.querySelector(`[data-info="${partName}"]`);

    const visitorResult = await request('/account/visitor');
    const visitor = visitorResult.ok ? visitorResult.data.visitor : null;
    findPart('ip').textContent = visitor && visitor.ip ? visitor.ip : 'Nggak ketahuan';
    findPart('location').textContent = locationText(visitor);

    async function refreshBattery() {
      const battery = await readBattery();
      findPart('battery').textContent = batteryText(battery);
      const batteryFill = findPart('battery-fill');
      batteryFill.style.width = battery ? `${battery.level}%` : '0';
      batteryFill.className = 'battery-fill' + (battery && battery.level <= 20 ? ' low' : battery && battery.level <= 50 ? ' medium' : '') + (battery && battery.charging ? ' charging' : '');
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

  // kirim IP/lokasi/baterai ke server buat Dev Panel, sekarang lalu tiap 2 menit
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
      toastElement.className = 'toast card';
      toastElement.setAttribute('role', 'status');
      document.body.appendChild(toastElement);
    }
    toastElement.textContent = messageText;
    toastElement.hidden = false;
    // Ulang animasi masuk tiap ada toast baru.
    toastElement.classList.remove('show');
    void toastElement.offsetWidth;
    toastElement.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastElement.hidden = true; }, 2600);
  }

  async function logout() {
    const logoutResult = await request('/auth/logout', { method: 'POST' });
    if (!logoutResult.ok) return showToast(logoutResult.data.message || 'Gagal keluar. Coba lagi ya.');
    location.href = '/';
  }

  // Animasi masuk 5 detik: grid, logo dicap, judul diketik, tagline, bar loading.
  // Dipakai buat pembuka web (sekali per sesi) dan abis login. Ketuk di mana aja buat lewati.
  const ENTRANCE_MILLISECONDS = 5000;
  let entranceScreen = null;

  function closeEntrance() {
    if (!entranceScreen) return;
    const closingScreen = entranceScreen;
    entranceScreen = null;
    closingScreen.classList.add('closing');
    document.documentElement.classList.remove('intro', 'entrance-playing');
    setTimeout(() => closingScreen.remove(), 320);
  }

  function playEntrance(titleText, taglineText) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.remove('intro');
      return;
    }
    if (entranceScreen) entranceScreen.remove();
    document.documentElement.classList.add('entrance-playing');
    entranceScreen = document.createElement('div');
    entranceScreen.className = 'entrance-screen';
    entranceScreen.setAttribute('role', 'status');
    entranceScreen.innerHTML = `
      <div class="entrance-grid"></div>
      <div class="entrance-logo"><img src="/assets/favicon.png" alt="" width="80" height="80"></div>
      <div class="entrance-title">${escapeText(titleText)}</div>
      <div class="entrance-tagline">${escapeText(taglineText)}</div>
      <div class="entrance-bar"><span></span></div>
      <div class="entrance-percent">0%</div>
      <div class="entrance-skip">ketuk di mana aja buat lewati</div>`;
    document.body.appendChild(entranceScreen);
    document.documentElement.classList.remove('intro');
    entranceScreen.addEventListener('click', closeEntrance);

    // Angka persen ngikutin bar loading.
    const percentElement = entranceScreen.querySelector('.entrance-percent');
    const startTime = performance.now();
    const playingScreen = entranceScreen;
    function drawPercent(now) {
      if (entranceScreen !== playingScreen) return;
      const progress = Math.min(1, (now - startTime) / (ENTRANCE_MILLISECONDS - 400));
      percentElement.textContent = Math.round(100 * progress) + '%';
      if (progress < 1) requestAnimationFrame(drawPercent);
    }
    requestAnimationFrame(drawPercent);
    setTimeout(() => { if (entranceScreen === playingScreen) closeEntrance(); }, ENTRANCE_MILLISECONDS);
  }

  // Pembuka web: server ngasih class "intro" di <html> buat kunjungan pertama per sesi.
  // Kalau barusan login, yang diputar animasi "Halo, nama!" aja (di setupTopbar).
  if (document.documentElement.classList.contains('intro') && !/(?:^|;\s*)yannz_welcome=1/.test(document.cookie)) {
    playEntrance('Yannz API', 'API simpel buat bot dan project kamu');
  }
  // Jaga-jaga: kalau animasi "Halo" nggak jadi diputar, halaman jangan ketahan.
  setTimeout(() => { if (!entranceScreen) document.documentElement.classList.remove('intro'); }, 2500);

  // topbar: link Panel cuma buat owner, pasang tombol logout, cek animasi "Halo"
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
    if (account && /(?:^|;\s*)yannz_welcome=1/.test(document.cookie)) {
      document.cookie = 'yannz_welcome=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      const firstName = String(account.accountName || account.name || '').split(' ')[0] || 'kamu';
      playEntrance(`Halo, ${firstName}!`, 'Bentar ya, lagi nyiapin dashboard kamu');
    } else if (!entranceScreen) {
      document.documentElement.classList.remove('intro');
    }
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

  // gambar buat upload (bukti bayar, QRIS manual). Kecil dikirim apa adanya,
  // gede dikecilin ke JPEG max 1280px biar di bawah 1 MB.
  const UPLOAD_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.onload = () => resolve(fileReader.result);
      fileReader.onerror = () => reject(new Error('Gambarnya nggak kebaca.'));
      fileReader.readAsDataURL(file);
    });
  }
  async function readImageForUpload(file) {
    if (!file || !file.type.startsWith('image/')) throw new Error('Pilih file gambar ya (JPG, PNG, atau WEBP).');
    if (UPLOAD_IMAGE_TYPES.includes(file.type) && file.size <= 900 * 1024) return readFileAsDataUrl(file);
    const imageBitmap = await createImageBitmap(file).catch(() => null);
    if (!imageBitmap) throw new Error('Gambarnya nggak bisa dibuka. Coba foto lain.');
    const scale = Math.min(1, 1280 / Math.max(imageBitmap.width, imageBitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(imageBitmap.width * scale);
    canvas.height = Math.round(imageBitmap.height * scale);
    const canvasContext = canvas.getContext('2d');
    canvasContext.fillStyle = '#fff';
    canvasContext.fillRect(0, 0, canvas.width, canvas.height);
    canvasContext.drawImage(imageBitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.85);
  }

  // Angka di .stat-number (dan elemen lain yang dikasih) naik dari 0 ke nilainya.
  // Teks kayak "Rp10.000" atau "12" dibaca: awalan, angka (titik ribuan), akhiran.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function countUp(containerElement) {
    if (!containerElement || reduceMotion) return;
    const numberElements = containerElement.matches('.stat-number, [data-count-up]')
      ? [containerElement]
      : containerElement.querySelectorAll('.stat-number, [data-count-up]');
    for (const numberElement of numberElements) {
      const numberParts = numberElement.textContent.trim().match(/^(\D*)([\d.]+)(\D*)$/);
      if (!numberParts) continue;
      const [, prefixText, digitText, suffixText] = numberParts;
      const targetNumber = Number(digitText.replace(/\./g, ''));
      if (!targetNumber) continue;
      const startTime = performance.now();
      const durationMilliseconds = 700;
      function drawFrame(now) {
        const progress = Math.min(1, (now - startTime) / durationMilliseconds);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        numberElement.textContent = prefixText + Math.round(targetNumber * easedProgress).toLocaleString('id-ID') + suffixText;
        if (progress < 1) requestAnimationFrame(drawFrame);
      }
      requestAnimationFrame(drawFrame);
    }
  }

  // Dialog konfirmasi bergaya web (pengganti confirm() bawaan browser yang polos).
  // Hasil: Promise<boolean>. Esc / klik di luar = batal.
  function askConfirm(questionText, options) {
    const dialogOptions = Object.assign({ confirmText: 'Oke', cancelText: 'Batal', danger: false, title: 'Yakin?' }, options || {});
    return new Promise((resolve) => {
      const previousFocus = document.activeElement;
      const dialogBackdrop = document.createElement('div');
      dialogBackdrop.className = 'dialog-backdrop';
      dialogBackdrop.innerHTML = `
        <div class="dialog card" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
          <div class="dialog-title" id="dialog-title">${escapeText(dialogOptions.title)}</div>
          <p class="dialog-text">${escapeText(questionText)}</p>
          <div class="dialog-actions">
            <button type="button" class="button small secondary" data-dialog="cancel">${escapeText(dialogOptions.cancelText)}</button>
            <button type="button" class="button small${dialogOptions.danger ? ' danger' : ''}" data-dialog="confirm">${escapeText(dialogOptions.confirmText)}</button>
          </div>
        </div>`;
      function closeDialog(answer) {
        document.removeEventListener('keydown', handleKey);
        dialogBackdrop.classList.add('closing');
        setTimeout(() => dialogBackdrop.remove(), 180);
        if (previousFocus && previousFocus.focus) previousFocus.focus();
        resolve(answer);
      }
      function handleKey(keyEvent) {
        if (keyEvent.key === 'Escape') closeDialog(false);
      }
      dialogBackdrop.addEventListener('click', (clickEvent) => {
        const dialogButton = clickEvent.target.closest('[data-dialog]');
        if (dialogButton) return closeDialog(dialogButton.dataset.dialog === 'confirm');
        if (clickEvent.target === dialogBackdrop) closeDialog(false);
      });
      document.addEventListener('keydown', handleKey);
      document.body.appendChild(dialogBackdrop);
      dialogBackdrop.querySelector('[data-dialog="confirm"]').focus();
    });
  }

  return {
    askConfirm,
    readImageForUpload, countUp,
    request, escapeText, countryName, locationText, formatTime, timeAgo, readBattery, batteryText,
    renderInfoCards, startPresence, showToast, logout, setupTopbar, showAnnouncement
  };
})();
