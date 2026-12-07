'use strict';
// Dev Panel: Ringkasan, Pengguna (IP, lokasi, baterai, blokir), Endpoint, Pengaturan.
(async function () {
  const account = await YannApi.setupTopbar();
  if (!account || !account.isOwner) return location.assign('/home');
  YannApi.startPresence();

  const findPart = (partName) => document.querySelector(`[data-part="${partName}"]`);
  const ACTION_NAMES = {
    login: 'Masuk', logout: 'Keluar', register: 'Daftar', login_failed: 'Gagal masuk', email_verify: 'Verifikasi email',
    password_reset: 'Ganti sandi', ban_user: 'Blokir user', unban_user: 'Buka blokir', update_settings: 'Ubah pengaturan',
    create_order: 'Bikin pesanan', send_proof: 'Kirim bukti bayar', approve_order: 'Terima pembayaran', reject_order: 'Tolak pembayaran',
    save_package: 'Simpan paket', save_payment_settings: 'Ubah cara bayar', save_qris_manual: 'Ganti QRIS manual',
    delete_qris_manual: 'Hapus QRIS manual', new_api_key: 'Bikin API key'
  };
  const loadedTabs = new Set();

  // ---------- Tab ----------
  // Penanda kuning yang meluncur ke tab aktif.
  const tabContainer = document.querySelector('.tabs');
  const tabIndicator = document.createElement('span');
  tabIndicator.className = 'tab-indicator';
  tabContainer.prepend(tabIndicator);
  tabContainer.classList.add('has-indicator');
  function moveTabIndicator() {
    const activeButton = tabContainer.querySelector('button.active');
    if (!activeButton) return;
    tabIndicator.style.width = activeButton.offsetWidth + 'px';
    tabIndicator.style.height = activeButton.offsetHeight + 'px';
    tabIndicator.style.transform = `translate(${activeButton.offsetLeft}px, ${activeButton.offsetTop}px)`;
  }
  window.addEventListener('resize', moveTabIndicator);

  function openTab(tabName) {
    for (const tabButton of document.querySelectorAll('[data-tab]')) tabButton.classList.toggle('active', tabButton.dataset.tab === tabName);
    moveTabIndicator();
    for (const panelElement of document.querySelectorAll('[data-panel]')) panelElement.hidden = panelElement.dataset.panel !== tabName;
    history.replaceState(null, '', '#' + tabName);
    if (tabName === 'summary') loadSummary();
    if (tabName === 'users' && !loadedTabs.has('users')) loadUsers();
    if (tabName === 'premium') loadPremium();
    if (tabName === 'endpoints' && !loadedTabs.has('endpoints')) loadEndpoints();
    if (tabName === 'settings' && !loadedTabs.has('settings')) loadSettings();
    loadedTabs.add(tabName);
  }
  for (const tabButton of document.querySelectorAll('[data-tab]')) tabButton.addEventListener('click', () => openTab(tabButton.dataset.tab));

  // ---------- Ringkasan ----------
  let summaryData = null;
  async function readSummary() {
    const summaryResult = await YannApi.request('/panel/api/summary');
    if (!summaryResult.ok) {
      YannApi.showToast(summaryResult.data.message || 'Ringkasan gagal diambil. Coba refresh.');
      return null;
    }
    summaryData = summaryResult.data;
    return summaryData;
  }

  async function loadSummary() {
    const summary = await readSummary();
    if (!summary) return;
    const statTiles = [
      ['Total pengguna', summary.totalUsers],
      ['Aktif 24 jam', summary.activeToday],
      ['Daftar hari ini', summary.newToday],
      ['Diblokir', summary.bannedUsers],
      ['Endpoint', summary.endpointCount]
    ];
    findPart('stats').innerHTML = statTiles.map(([labelText, numberValue]) =>
      `<div class="tile"><div class="stat-number">${Number(numberValue) || 0}</div><div class="stat-label">${labelText}</div></div>`).join('');
    YannApi.countUp(findPart('stats'));
    findPart('maintenance-state').innerHTML = summary.maintenance.enabled
      ? '<span class="badge danger">Maintenance aktif</span>'
      : '<span class="badge good">Web normal</span>';
    findPart('activity').innerHTML = summary.recentActivity.length
      ? summary.recentActivity.map((activity) => `
          <div class="activity">
            <span><b>${YannApi.escapeText(ACTION_NAMES[activity.action] || activity.action)}</b> · ${YannApi.escapeText(activity.email)}${activity.ip ? ` <span class="muted">· ${YannApi.escapeText(activity.ip)}</span>` : ''}</span>
            <span class="muted small-text">${YannApi.timeAgo(activity.at)}</span>
          </div>`).join('')
      : '<div class="empty">Belum ada aktivitas.</div>';
  }

  // ---------- Pengguna ----------
  let searchTimer = null;
  function makeMetaRow(labelText, valueText) {
    return `<div class="meta-row"><dt>${labelText}</dt><dd>${YannApi.escapeText(valueText || '-')}</dd></div>`;
  }

  function makeUserCard(user) {
    const locationText = user.country ? [user.region, YannApi.countryName(user.country)].filter(Boolean).join(', ') : '-';
    const statusBadge = user.status === 'banned' ? '<span class="badge danger">Diblokir</span>' : '<span class="badge good">Aktif</span>';
    const actionButton = user.isOwner
      ? '<span class="badge accent">Developer</span>'
      : `<button type="button" class="button small ${user.status === 'banned' ? 'secondary' : 'danger'}" data-user-id="${user.id}" data-new-status="${user.status === 'banned' ? 'active' : 'banned'}">${user.status === 'banned' ? 'Buka blokir' : 'Blokir'}</button>`;
    return `
      <article class="card section list-item">
        <img class="avatar small" src="${YannApi.escapeText(user.picture || '/assets/favicon.png')}" alt="" width="40" height="40" referrerpolicy="no-referrer" loading="lazy">
        <div class="list-main">
          <div class="row space-between"><span class="list-title">${YannApi.escapeText(user.name || user.email)}</span>${statusBadge}</div>
          <div class="muted small-text">${YannApi.escapeText(user.email)}</div>
          <dl class="meta">
            ${makeMetaRow('ID', user.publicId)}
            ${makeMetaRow('Login', user.loginWith)}
            ${makeMetaRow('IP', user.ip)}
            ${makeMetaRow('Lokasi', locationText)}
            ${makeMetaRow('Baterai', user.battery ? YannApi.batteryText(user.battery) : '-')}
            ${makeMetaRow('Terakhir aktif', user.lastSeenAt ? YannApi.timeAgo(user.lastSeenAt) : '-')}
            ${makeMetaRow('Daftar', YannApi.formatTime(user.createdAt))}
          </dl>
          <div class="row actions">${actionButton}</div>
        </div>
      </article>`;
  }

  async function loadUsers() {
    const searchText = findPart('user-search').value.trim();
    const userResult = await YannApi.request('/panel/api/users?search=' + encodeURIComponent(searchText));
    const userList = findPart('user-list');
    if (!userResult.ok) {
      userList.innerHTML = `<div class="card section empty">${YannApi.escapeText(userResult.data.message || 'Gagal ngambil data user.')}</div>`;
      return;
    }
    const users = userResult.data.users;
    findPart('user-count').textContent = `${users.length} ditampilkan`;
    userList.innerHTML = users.length ? users.map(makeUserCard).join('') : '<div class="card section empty">Belum ada user.</div>';
  }

  findPart('user-search').addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(loadUsers, 300);
  });

  findPart('user-list').addEventListener('click', async (clickEvent) => {
    const statusButton = clickEvent.target.closest('[data-user-id]');
    if (!statusButton) return;
    const newStatus = statusButton.dataset.newStatus;
    if (newStatus === 'banned' && !(await YannApi.askConfirm('Dia bakal langsung ke-logout di semua perangkat.', { title: 'Blokir user ini?', confirmText: 'Blokir', danger: true }))) return;
    statusButton.disabled = true;
    const statusResult = await YannApi.request(`/panel/api/users/${statusButton.dataset.userId}/status`, { method: 'POST', body: { status: newStatus } });
    YannApi.showToast(statusResult.ok ? (newStatus === 'banned' ? 'User diblokir' : 'Blokir dibuka') : (statusResult.data.message || 'Gagal'));
    loadUsers();
  });

  // ---------- Premium ----------
  const METHOD_NAMES = { qris_auto: 'QRIS otomatis', qris_manual: 'QRIS manual', gopay: 'GoPay', dana: 'DANA' };
  const STATUS_NAMES = { pending: 'Belum bayar', checking: 'Perlu dicek', paid: 'Lunas', rejected: 'Ditolak', expired: 'Kedaluwarsa', cancelled: 'Dibatalin' };
  const STATUS_BADGES = { pending: '', checking: 'accent', paid: 'good', rejected: 'danger', expired: 'danger', cancelled: '' };
  const packageForm = document.querySelector('[data-form="package"]');
  const paymentSettingsForm = document.querySelector('[data-form="payment-settings"]');
  const qrisManualForm = document.querySelector('[data-form="qris-manual"]');
  let premiumPackages = [];

  function formatRupiah(amount) {
    return 'Rp' + Number(amount || 0).toLocaleString('id-ID');
  }

  function showFormMessage(partName, isSuccess, messageText) {
    const messageElement = findPart(partName);
    messageElement.textContent = messageText;
    messageElement.className = 'message ' + (isSuccess ? 'success' : 'error');
  }

  function reviewTileHtml(order) {
    return `
          <div class="tile order-review" data-review-order="${YannApi.escapeText(order.orderId)}">
            <div>
              <div class="list-title">${YannApi.escapeText(order.packageName)} · ${formatRupiah(order.total)}</div>
              <div class="muted small-text">${METHOD_NAMES[order.method]} · ${YannApi.escapeText(order.email)} · ${YannApi.escapeText(order.orderId)} · ${YannApi.timeAgo(order.createdAt)}</div>
              <label class="field spaced">Alasan kalau ditolak<input class="input" name="rejectReason" maxlength="200" placeholder="Nominalnya beda / bukti nggak jelas"></label>
              <div class="row actions">
                <button type="button" class="button small" data-review-action="approve">Terima</button>
                <button type="button" class="button small danger" data-review-action="reject">Tolak</button>
              </div>
            </div>
            <a href="/panel/api/premium/orders/${encodeURIComponent(order.orderId)}/proof" target="_blank" rel="noopener">
              <img class="proof-image" src="/panel/api/premium/orders/${encodeURIComponent(order.orderId)}/proof" alt="Bukti bayar" loading="lazy">
            </a>
          </div>`;
  }

  function renderReviewList(orders) {
    const checkingOrders = orders.filter((order) => order.status === 'checking');
    findPart('review-list').innerHTML = checkingOrders.length
      ? checkingOrders.map(reviewTileHtml).join('')
      : '<div class="empty">Aman, nggak ada yang perlu dicek.</div>';
  }

  // Cek invoice: cari pesanan siapa aja pakai kode
  function renderInvoiceResult(order) {
    const invoiceRows = [
      ['Kode', YannApi.escapeText(order.orderId)],
      ['Pembeli', YannApi.escapeText(order.email)],
      ['Paket', `${YannApi.escapeText(order.packageName)} (${YannApi.escapeText(order.tier)}, ${order.permanent ? 'Permanen' : order.durationDays + ' hari'})`],
      ['Cara bayar', METHOD_NAMES[order.method]],
      ['Total', `${formatRupiah(order.total)} (harga ${formatRupiah(order.amount)} + biaya ${formatRupiah(order.fee)})`],
      ['Status', `<span class="badge ${STATUS_BADGES[order.status]}">${STATUS_NAMES[order.status]}</span>`],
      ['Dibuat', YannApi.formatTime(order.createdAt)]
    ];
    if (order.paidAt) invoiceRows.push(['Lunas', YannApi.formatTime(order.paidAt)]);
    if (order.cancelledAt) invoiceRows.push(['Dibatalin', YannApi.formatTime(order.cancelledAt)]);
    if (order.rejectReason) invoiceRows.push(['Alasan ditolak', YannApi.escapeText(order.rejectReason)]);
    findPart('invoice-result').innerHTML = `
      <dl class="invoice-list">${invoiceRows.map(([labelText, valueHtml]) => `<dt>${labelText}</dt><dd>${valueHtml}</dd>`).join('')}</dl>
      ${order.status === 'checking' ? reviewTileHtml(order) : ''}`;
  }

  findPart('invoice-form').addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const orderCode = submitEvent.target.elements.orderCode.value.trim().toUpperCase();
    if (!/^[A-Z0-9]{4,40}$/.test(orderCode)) return YannApi.showToast('Kodenya huruf & angka aja.');
    const invoiceResult = await YannApi.request('/panel/api/premium/orders/' + encodeURIComponent(orderCode));
    if (!invoiceResult.ok) {
      findPart('invoice-result').innerHTML = '';
      return YannApi.showToast(invoiceResult.data.message || 'Gagal ngecek invoice.');
    }
    renderInvoiceResult(invoiceResult.data.order);
  });

  function renderQrisManualPreview(paymentSettings) {
    const hasImage = Boolean(paymentSettings.qrisManualUpdatedAt);
    findPart('qris-manual-preview').innerHTML = hasImage
      ? `<img class="qris-image" src="/panel/api/premium/qris-manual?v=${new Date(paymentSettings.qrisManualUpdatedAt).getTime()}" alt="QRIS manual">`
      : '<div class="empty">Belum ada gambar QRIS.</div>';
    document.querySelector('[data-action="delete-qris-manual"]').hidden = !hasImage;
  }

  async function loadPremium() {
    const premiumResult = await YannApi.request('/panel/api/premium');
    if (!premiumResult.ok) {
      findPart('payment-state').textContent = premiumResult.data.message || 'Gagal ngambil data. Migrasi 027 udah dijalanin?';
      return;
    }
    const premiumData = premiumResult.data;
    premiumPackages = premiumData.packages;
    const paymentBadges = [
      premiumData.qrisAutoReady ? '<span class="badge good">QRIS otomatis nyala</span>' : '<span class="badge">QRIS otomatis mati</span>',
      premiumData.qrisAutoReady ? (premiumData.qrisAutoWebhookReady ? '<span class="badge good">Webhook siap</span>' : '<span class="badge danger">Webhook belum diatur</span>') : '',
      premiumData.testMode ? '<span class="badge accent">Mode tes</span>' : '',
      premiumData.methods.length ? '' : '<span class="badge danger">Belum ada cara bayar</span>'
    ];
    findPart('payment-state').innerHTML = `<span class="row">${paymentBadges.join('')}</span>`;
    findPart('income').innerHTML = [
      ['Bulan ini', formatRupiah(premiumData.income.paidThisMonth)],
      ['Total masuk', formatRupiah(premiumData.income.paidTotal)],
      ['Lunas', premiumData.income.paidCount],
      ['Perlu dicek', premiumData.income.checkingCount]
    ].map(([labelText, valueText]) => `<div class="tile"><div class="stat-number">${YannApi.escapeText(valueText)}</div><div class="stat-label">${labelText}</div></div>`).join('');
    YannApi.countUp(findPart('income'));
    renderReviewList(premiumData.orders);
    for (const fieldName of ['gopayNumber', 'gopayName', 'danaNumber', 'danaName']) paymentSettingsForm.elements[fieldName].value = premiumData.paymentSettings[fieldName];
    renderQrisManualPreview(premiumData.paymentSettings);
    findPart('package-list').innerHTML = premiumPackages.length
      ? premiumPackages.map((premiumPackage) => `
          <div class="tile list-item">
            <span class="list-main"><span class="list-title">${YannApi.escapeText(premiumPackage.name)}</span><br>
              <span class="muted small-text">${premiumPackage.tier} · ${formatRupiah(premiumPackage.price)} · ${premiumPackage.permanent ? 'Permanen' : premiumPackage.durationDays + ' hari'}</span></span>
            <span class="badge ${premiumPackage.active ? 'good' : ''}">${premiumPackage.active ? 'Aktif' : 'Mati'}</span>
            <button type="button" class="button small secondary" data-edit-package="${premiumPackage.id}">Edit</button>
          </div>`).join('')
      : '<div class="empty">Belum ada paket. Tambahin di atas.</div>';
    findPart('order-list').innerHTML = premiumData.orders.length
      ? premiumData.orders.map((order) => `
          <div class="activity">
            <span><b>${YannApi.escapeText(order.packageName)}</b> · ${METHOD_NAMES[order.method]} · ${formatRupiah(order.total)}<br>
              <span class="muted small-text">${YannApi.escapeText(order.email)} · ${YannApi.escapeText(order.orderId)} · ${YannApi.timeAgo(order.createdAt)}</span></span>
            <span class="badge ${STATUS_BADGES[order.status]}">${order.status === 'checking' ? '<span class="pulse-dot"></span>' : ''}${STATUS_NAMES[order.status]}</span>
          </div>`).join('')
      : '<div class="empty">Belum ada pesanan.</div>';
  }

  async function handleReviewClick(clickEvent) {
    const reviewButton = clickEvent.target.closest('[data-review-action]');
    if (!reviewButton) return;
    const reviewItem = reviewButton.closest('[data-review-order]');
    const reviewAction = reviewButton.dataset.reviewAction;
    if (reviewAction === 'approve' && !(await YannApi.askConfirm('Cek dulu mutasi GoPay/DANA/QRIS kamu. Kalau diterima, Premium-nya langsung aktif.', { title: 'Pembayarannya udah masuk?', confirmText: 'Terima' }))) return;
    reviewButton.disabled = true;
    const reviewResult = await YannApi.request(`/panel/api/premium/orders/${encodeURIComponent(reviewItem.dataset.reviewOrder)}/${reviewAction}`, {
      method: 'POST',
      body: reviewAction === 'reject' ? { reason: reviewItem.querySelector('[name="rejectReason"]').value } : {}
    });
    reviewButton.disabled = false;
    if (!reviewResult.ok) return YannApi.showToast(reviewResult.data.message || 'Gagal. Coba lagi.');
    YannApi.showToast(reviewAction === 'approve' ? 'Diterima, Premium-nya udah aktif.' : 'Ditolak. Pembeli bisa kirim ulang bukti.');
    findPart('invoice-result').innerHTML = '';
    loadPremium();
  }
  findPart('review-list').addEventListener('click', handleReviewClick);
  findPart('invoice-result').addEventListener('click', handleReviewClick);

  paymentSettingsForm.addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const saveResult = await YannApi.request('/panel/api/premium/payment-settings', {
      method: 'POST',
      body: Object.fromEntries(['gopayNumber', 'gopayName', 'danaNumber', 'danaName'].map((fieldName) => [fieldName, paymentSettingsForm.elements[fieldName].value]))
    });
    showFormMessage('payment-settings-message', saveResult.ok, saveResult.ok ? 'Udah disimpan.' : (saveResult.data.message || 'Gagal nyimpen.'));
    if (saveResult.ok) loadPremium();
  });

  qrisManualForm.addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    let imageDataUrl;
    try {
      imageDataUrl = await YannApi.readImageForUpload(qrisManualForm.elements.qrisImage.files[0]);
    } catch (error) {
      return YannApi.showToast(error.message);
    }
    const uploadResult = await YannApi.request('/panel/api/premium/qris-manual', { method: 'POST', body: { image: imageDataUrl } });
    if (!uploadResult.ok) return YannApi.showToast(uploadResult.data.message || 'Upload gagal.');
    qrisManualForm.reset();
    YannApi.showToast('QRIS udah diganti.');
    loadPremium();
  });

  document.querySelector('[data-action="delete-qris-manual"]').addEventListener('click', async () => {
    if (!(await YannApi.askConfirm('Pembeli nggak bisa pilih QRIS manual lagi sampai kamu upload gambar baru.', { title: 'Hapus QRIS manual?', confirmText: 'Hapus', danger: true }))) return;
    const deleteResult = await YannApi.request('/panel/api/premium/qris-manual', { method: 'DELETE' });
    if (!deleteResult.ok) return YannApi.showToast(deleteResult.data.message || 'Gagal ngehapus.');
    loadPremium();
  });

  // paket permanen nggak butuh durasi
  function syncDurationField() {
    const isPermanent = packageForm.elements.permanent.checked;
    packageForm.elements.durationDays.disabled = isPermanent;
    packageForm.elements.durationDays.required = !isPermanent;
  }
  packageForm.elements.permanent.addEventListener('change', syncDurationField);

  function resetPackageForm() {
    packageForm.reset();
    syncDurationField();
    packageForm.elements.id.value = '';
    findPart('package-submit').textContent = 'Tambah paket';
    document.querySelector('[data-action="cancel-edit"]').hidden = true;
  }

  findPart('package-list').addEventListener('click', (clickEvent) => {
    const editButton = clickEvent.target.closest('[data-edit-package]');
    if (!editButton) return;
    const premiumPackage = premiumPackages.find((item) => item.id === editButton.dataset.editPackage);
    if (!premiumPackage) return;
    packageForm.elements.id.value = premiumPackage.id;
    packageForm.elements.name.value = premiumPackage.name;
    packageForm.elements.tier.value = premiumPackage.tier;
    packageForm.elements.price.value = premiumPackage.price;
    packageForm.elements.permanent.checked = premiumPackage.permanent;
    packageForm.elements.durationDays.value = premiumPackage.permanent ? '' : premiumPackage.durationDays;
    syncDurationField();
    packageForm.elements.active.checked = premiumPackage.active;
    findPart('package-submit').textContent = 'Simpan';
    document.querySelector('[data-action="cancel-edit"]').hidden = false;
    packageForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.querySelector('[data-action="cancel-edit"]').addEventListener('click', resetPackageForm);

  packageForm.addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const saveResult = await YannApi.request('/panel/api/premium/packages', {
      method: 'POST',
      body: {
        id: packageForm.elements.id.value || undefined,
        name: packageForm.elements.name.value,
        tier: packageForm.elements.tier.value,
        price: Number(packageForm.elements.price.value),
        durationDays: Number(packageForm.elements.durationDays.value),
        permanent: packageForm.elements.permanent.checked,
        active: packageForm.elements.active.checked
      }
    });
    showFormMessage('package-message', saveResult.ok, saveResult.ok ? 'Paketnya udah disimpan.' : (saveResult.data.message || 'Gagal nyimpen.'));
    if (saveResult.ok) {
      resetPackageForm();
      loadPremium();
    }
  });

  // ---------- Endpoint ----------
  async function loadEndpoints() {
    const endpointResult = await YannApi.request('/panel/api/endpoints');
    const endpoints = endpointResult.ok ? endpointResult.data.endpoints : [];
    findPart('endpoint-list').innerHTML = endpoints.length
      ? endpoints.map((endpoint) => `
          <div class="tile list-item">
            <span class="method ${endpoint.method === 'POST' ? 'post' : ''}">${endpoint.method}</span>
            <span class="list-main"><span class="list-title">${YannApi.escapeText(endpoint.name)}</span><br><span class="endpoint-path">${YannApi.escapeText(endpoint.path)}</span></span>
            <span class="badge ${endpoint.premium ? 'accent' : ''}">${endpoint.premium ? 'Premium' : YannApi.escapeText(endpoint.category)}</span>
          </div>`).join('')
      : '<div class="empty">Belum ada endpoint.</div>';
  }

  // ---------- Pengaturan ----------
  async function loadSettings() {
    const summary = summaryData || await readSummary();
    if (!summary) return;
    findPart('maintenance-enabled').checked = summary.maintenance.enabled;
    findPart('maintenance-message').value = summary.maintenance.message;
    findPart('announce-message').value = summary.announcement || '';
  }

  document.querySelector('[data-action="save-settings"]').addEventListener('click', async (clickEvent) => {
    const saveButton = clickEvent.currentTarget;
    const settingsMessage = findPart('settings-message');
    saveButton.disabled = true;
    const saveResult = await YannApi.request('/panel/api/settings', {
      method: 'POST',
      body: {
        maintenanceEnabled: findPart('maintenance-enabled').checked,
        maintenanceMessage: findPart('maintenance-message').value,
        announceMessage: findPart('announce-message').value
      }
    });
    saveButton.disabled = false;
    settingsMessage.textContent = saveResult.ok ? 'Tersimpan.' : (saveResult.data.message || 'Gagal nyimpen.');
    settingsMessage.className = 'message ' + (saveResult.ok ? 'success' : 'error');
    if (saveResult.ok) summaryData = null;
  });

  window.addEventListener('hashchange', () => {
    const hashTab = location.hash.slice(1);
    if (['summary', 'users', 'premium', 'endpoints', 'settings'].includes(hashTab)) openTab(hashTab);
  });
  YannApi.renderInfoCards(findPart('info-cards'));
  const startTab = location.hash.slice(1);
  openTab(['summary', 'users', 'premium', 'endpoints', 'settings'].includes(startTab) ? startTab : 'summary');
})();
