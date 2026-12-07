'use strict';
// Halaman Premium: pilih paket, pilih cara bayar, lalu bayar.
// QRIS otomatis dicek sendiri; QRIS manual, GoPay, dan DANA pakai upload bukti bayar.
(async function () {
  const account = await YannApi.setupTopbar();
  if (!account) return location.assign('/?next=/price');
  YannApi.startPresence();

  const findPart = (partName) => document.querySelector(`[data-part="${partName}"]`);
  const METHOD_NAMES = { qris_auto: 'QRIS otomatis', qris_manual: 'QRIS manual', gopay: 'GoPay', dana: 'DANA' };
  const METHOD_NOTES = {
    qris_auto: 'Scan, bayar, beres. Langsung aktif.',
    qris_manual: 'Scan QRIS, lalu kirim bukti bayarnya.',
    gopay: 'Transfer ke GoPay, lalu kirim buktinya.',
    dana: 'Transfer ke DANA, lalu kirim buktinya.'
  };
  const STATUS_NAMES = { pending: 'Belum dibayar', checking: 'Lagi dicek', paid: 'Lunas', rejected: 'Ditolak', expired: 'Kedaluwarsa', cancelled: 'Dibatalin' };
  const STATUS_BADGES = { pending: 'accent', checking: 'accent', paid: 'good', rejected: 'danger', expired: 'danger', cancelled: '' };
  const OPEN_STATUSES = ['pending', 'checking', 'rejected'];
  let availableMethods = [];
  let chosenPackageId = '';
  // kode pesanan yang belum beres. Selama masih ada, nggak bisa bikin pesanan baru.
  let openOrderId = '';
  let allPackages = [];
  // pilihan durasi tiap kartu rank: { PREMIUM: id paket, ... }
  const chosenOptionByTier = {};
  let checkTimer = null;
  let countdownTimer = null;

  const TIER_ORDER = ['PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM'];

  function formatRupiah(amount) {
    return 'Rp' + Number(amount || 0).toLocaleString('id-ID');
  }

  function premiumText(premium) {
    if (premium.isOwner) return 'Kamu developer, semua endpoint Premium udah kebuka.';
    if (!premium.isPremium) return 'Kamu belum Premium. Pilih paket di bawah buat buka endpoint Premium.';
    if (!premium.expiresAt) return `Rank ${premium.tier} kamu aktif permanen.`;
    const afterText = premium.permanentTier ? `, abis itu balik ke ${premium.permanentTier} permanen` : '';
    return `Rank ${premium.tier} kamu aktif sampai ${YannApi.formatTime(premium.expiresAt)}${afterText}.`;
  }

  function durationText(item) {
    return item.permanent ? 'Permanen' : `${item.durationDays} hari`;
  }

  // benefit tiap rank — ditampilkan sebagai ✓ atau ✗
  const TIER_FEATURES = {
    PREMIUM: [
      { text: 'Semua endpoint Premium', ok: true },
      { text: '1.000 request / hari', ok: true },
      { text: 'Endpoint khusus SULTAN', ok: false },
      { text: 'Endpoint khusus SEPUH', ok: false },
      { text: 'Endpoint khusus FREEDOM', ok: false },
      { text: 'Request tanpa batas', ok: false },
      { text: 'Badge PREMIUM di profil', ok: true }
    ],
    SULTAN: [
      { text: 'Semua endpoint Premium', ok: true },
      { text: '3.000 request / hari', ok: true },
      { text: 'Endpoint khusus SULTAN', ok: true },
      { text: 'Endpoint khusus SEPUH', ok: false },
      { text: 'Endpoint khusus FREEDOM', ok: false },
      { text: 'Request tanpa batas', ok: false },
      { text: 'Badge SULTAN di profil', ok: true }
    ],
    SEPUH: [
      { text: 'Semua endpoint Premium', ok: true },
      { text: '7.500 request / hari', ok: true },
      { text: 'Endpoint khusus SULTAN', ok: true },
      { text: 'Endpoint khusus SEPUH', ok: true },
      { text: 'Endpoint khusus FREEDOM', ok: false },
      { text: 'Request tanpa batas', ok: false },
      { text: 'Badge SEPUH di profil', ok: true }
    ],
    FREEDOM: [
      { text: 'Semua endpoint Premium', ok: true },
      { text: 'Request tanpa batas', ok: true },
      { text: 'Endpoint khusus SULTAN', ok: true },
      { text: 'Endpoint khusus SEPUH', ok: true },
      { text: 'Endpoint khusus FREEDOM', ok: true },
      { text: 'Prioritas server', ok: true },
      { text: 'Badge FREEDOM di profil', ok: true }
    ]
  };

  function featureListHtml(tierName) {
    return (TIER_FEATURES[tierName] || []).map((feature) =>
      `<li class="${feature.ok ? 'ok' : 'no'}"><span class="feat-icon">${feature.ok ? '✓' : '✗'}</span>${YannApi.escapeText(feature.text)}</li>`
    ).join('');
  }

  function stopTimers() {
    clearInterval(checkTimer);
    clearInterval(countdownTimer);
  }

  // 1 kartu per rank, isinya pilihan durasi (30 hari / Permanen)
  function groupPackagesByTier(packages) {
    return TIER_ORDER
      .map((tierName) => ({ tier: tierName, options: packages.filter((premiumPackage) => premiumPackage.tier === tierName) }))
      .filter((tierGroup) => tierGroup.options.length);
  }

  function tierTitle(tierName) {
    return 'Paket ' + tierName.charAt(0) + tierName.slice(1).toLowerCase();
  }

  function renderPackages(packages) {
    allPackages = packages;
    const packageContainer = findPart('packages');
    if (!availableMethods.length) {
      packageContainer.innerHTML = '<div class="empty">Pembayaran belum dibuka. Cek lagi nanti ya.</div>';
      return;
    }
    const tierGroups = groupPackagesByTier(packages);
    packageContainer.innerHTML = tierGroups.length
      ? tierGroups.map((tierGroup) => {
          const chosenOption = tierGroup.options.find((option) => option.id === chosenOptionByTier[tierGroup.tier]) || tierGroup.options[0];
          const daysOption = tierGroup.options.find((option) => option.durationDays && !option.permanent);
          const permOption = tierGroup.options.find((option) => option.permanent);
          const tierDescriptions = { PREMIUM: 'Cocok buat yang baru mulai.', SULTAN: 'Lebih banyak akses & kuota.', SEPUH: 'Hampir semua fitur terbuka.', FREEDOM: 'Tanpa batas, semua kebuka.' };
          return `
          <div class="tile package-card${chosenOption.id === chosenPackageId ? ' chosen' : ''}" data-tier="${tierGroup.tier}">
            <div class="pkg-head">
              <span class="pkg-rank">${YannApi.escapeText(tierGroup.tier)}</span>
              <span class="pkg-desc">${tierDescriptions[tierGroup.tier] || ''}</span>
            </div>
            <div class="pkg-price-row">
              <span class="pkg-price">${formatRupiah(chosenOption.price)}</span>
              <span class="pkg-period">/ ${chosenOption.permanent ? 'permanen' : chosenOption.durationDays + ' hari'}</span>
            </div>
            <div class="pkg-duration-box">
              <span class="pkg-duration-label">MASA AKTIF</span>
              <div class="chips package-options">
                ${tierGroup.options.map((option) => `
                  <button type="button" class="${option.id === chosenOption.id ? 'active' : ''}" data-tier="${tierGroup.tier}" data-package-option="${option.id}">${durationText(option)}</button>`).join('')}
              </div>
            </div>
            <div class="pkg-features">
              <span class="pkg-features-label">FITUR</span>
              <ul class="feature-list">${featureListHtml(tierGroup.tier)}</ul>
            </div>
            <button type="button" class="button pkg-buy" data-package-id="${chosenOption.id}">Upgrade ke ${tierGroup.tier}</button>
          </div>`;
        }).join('')
      : '<div class="empty">Paketnya belum ada.</div>';
  }

  function showMethodPicker(packageId) {
    if (openOrderId) {
      YannApi.showToast('Selesaikan atau batalin pesanan kamu yang sekarang dulu ya.');
      openOrderById(openOrderId);
      return;
    }
    chosenPackageId = packageId;
    document.querySelectorAll('.package-card').forEach((packageCard) => {
      packageCard.classList.toggle('chosen', packageCard.querySelector('[data-package-id]').dataset.packageId === packageId);
    });
    const methodContainer = findPart('methods');
    methodContainer.innerHTML = `
      <div class="info-label">Mau bayar pakai apa?</div>
      <div class="method-grid">
        ${availableMethods.map((method) => `
          <button type="button" class="tile method-option" data-method="${method}">
            <b>${METHOD_NAMES[method]}</b>
            <span class="muted small-text">${METHOD_NOTES[method]}</span>
          </button>`).join('')}
      </div>`;
    methodContainer.hidden = false;
    methodContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function renderHistory(orders) {
    findPart('history').innerHTML = orders.length
      ? orders.map((order) => `
          <div class="activity">
            <span><b>${YannApi.escapeText(order.packageName)}</b> · ${METHOD_NAMES[order.method]} · ${formatRupiah(order.total)}<br><span class="muted small-text">${YannApi.formatTime(order.createdAt)}</span></span>
            <span><button type="button" class="link-button" data-open-order="${YannApi.escapeText(order.orderId)}">${OPEN_STATUSES.includes(order.status) ? 'Buka' : 'Invoice'}</button> <span class="badge ${STATUS_BADGES[order.status]}">${STATUS_NAMES[order.status]}</span></span>
          </div>`).join('')
      : '<div class="empty">Belum ada pesanan.</div>';
  }

  function proofForm() {
    return `
      <form class="proof-form" data-part="proof-form">
        <label class="field">Bukti bayar (screenshot)
          <input class="input" type="file" name="proof" accept="image/jpeg,image/png,image/webp" required>
        </label>
        <button type="submit" class="button">Kirim bukti</button>
      </form>`;
  }

  function paymentTargetHtml(order) {
    if (order.method === 'qris_auto') {
      return order.hasQrCode
        ? `<img class="qris-image" src="/account/premium/orders/${encodeURIComponent(order.orderId)}/qr.svg" alt="QRIS" width="260" height="260">`
        : '<div class="muted">QR-nya belum ada. Coba bikin pesanan lagi.</div>';
    }
    if (order.method === 'qris_manual') {
      return `<img class="qris-image" src="/account/premium/qris-manual?v=${order.target.qrisVersion}" alt="QRIS" width="260" height="260">`;
    }
    return `
      <div class="transfer-target">
        <div class="info-label">${METHOD_NAMES[order.method]}</div>
        <div class="key-text transfer-number">${YannApi.escapeText(order.target.number)}</div>
        ${order.target.name ? `<div class="muted small-text">a.n. ${YannApi.escapeText(order.target.name)}</div>` : ''}
        <button type="button" class="button small secondary" data-copy="${YannApi.escapeText(order.target.number)}">Salin nomor</button>
      </div>`;
  }

  // rincian invoice pesanan
  function invoiceHtml(order) {
    const invoiceRows = [
      ['Kode', `<span class="key-text">${YannApi.escapeText(order.orderId)}</span> <button type="button" class="link-button" data-copy="${YannApi.escapeText(order.orderId)}">Salin</button>`],
      ['Paket', YannApi.escapeText(order.packageName)],
      ['Rank', YannApi.escapeText(order.tier)],
      ['Durasi', durationText(order)],
      ['Cara bayar', METHOD_NAMES[order.method]],
      ['Harga', formatRupiah(order.amount)],
      ['Biaya', formatRupiah(order.fee)],
      ['Total', `<b>${formatRupiah(order.total)}</b>`],
      ['Status', `<span class="badge ${STATUS_BADGES[order.status]}">${STATUS_NAMES[order.status]}</span>`],
      ['Dibuat', YannApi.formatTime(order.createdAt)]
    ];
    if (order.paidAt) invoiceRows.push(['Lunas', YannApi.formatTime(order.paidAt)]);
    if (order.cancelledAt) invoiceRows.push(['Dibatalin', YannApi.formatTime(order.cancelledAt)]);
    return `<dl class="invoice-list">${invoiceRows.map(([labelText, valueHtml]) => `<dt>${labelText}</dt><dd>${valueHtml}</dd>`).join('')}</dl>`;
  }

  function renderOrder(order) {
    const orderSection = findPart('order');
    orderSection.hidden = false;
    orderSection.dataset.orderId = order.orderId;
    orderSection.dataset.status = order.status;
    stopTimers();
    if (order.status === 'paid') {
      orderSection.innerHTML = `<div class="qris-box"><div class="paid-stamp"><svg viewBox="0 0 52 52" aria-hidden="true"><path d="M12 27 l9 9 l19 -20"/></svg></div><h2 class="section-title">Pembayaran masuk!</h2><p class="muted">${YannApi.escapeText(order.packageName)} udah aktif. Makasih ya.</p>${invoiceHtml(order)}</div>`;
      return;
    }
    if (order.status === 'expired') {
      orderSection.innerHTML = `<div class="qris-box"><h2 class="section-title">Pesanannya kedaluwarsa</h2><p class="muted">Santai, tinggal pilih paket lagi buat bikin pesanan baru.</p>${invoiceHtml(order)}</div>`;
      return;
    }
    if (order.status === 'cancelled') {
      const checkAgainHtml = order.method === 'qris_auto'
        ? '<p class="muted small-text">Keburu bayar QRIS-nya? Tenang, tekan Cek status. Pembayarannya tetap masuk.</p><div class="row actions"><button type="button" class="button small secondary" data-action="check-order">Cek status</button></div>'
        : '';
      orderSection.innerHTML = `<div class="qris-box"><h2 class="section-title">Pesanannya dibatalin</h2><p class="muted">Sekarang kamu bisa pilih paket lagi.</p>${checkAgainHtml}${invoiceHtml(order)}</div>`;
      return;
    }
    if (order.status === 'checking') {
      orderSection.innerHTML = `<div class="qris-box"><h2 class="section-title"><span class="pulse-dot"></span>Bukti udah dikirim</h2><p class="muted">Tunggu bentar ya, lagi dicek. Kalau udah diterima, Premium langsung aktif.</p><div class="row actions"><button type="button" class="button small secondary" data-action="check-order">Cek status</button></div>${invoiceHtml(order)}</div>`;
      checkTimer = setInterval(() => { if (document.visibilityState === 'visible') checkOrder(order.orderId, false); }, 15000);
      return;
    }
    const isAutomatic = order.method === 'qris_auto';
    orderSection.innerHTML = `
      <div class="qris-box">
        <h2 class="section-title">${isAutomatic ? 'Scan QRIS buat bayar' : `Bayar lewat ${METHOD_NAMES[order.method]}`}</h2>
        <div class="muted small-text">${YannApi.escapeText(order.packageName)} · ${durationText(order)} · kode ${YannApi.escapeText(order.orderId)}</div>
        ${order.status === 'rejected' ? `<div class="message error">Buktinya ditolak: ${YannApi.escapeText(order.rejectReason)}. Kirim ulang yang benar ya.</div>` : ''}
        ${paymentTargetHtml(order)}
        <div class="total-amount">${formatRupiah(order.total)}</div>
        ${order.fee ? `<div class="muted small-text">Harga ${formatRupiah(order.amount)} + biaya ${formatRupiah(order.fee)}</div>` : ''}
        ${isAutomatic ? '' : '<div class="muted small-text">Transfer pas sesuai nominal di atas, biar gampang dicek.</div>'}
        <div class="small-text" data-part="countdown"></div>
        ${isAutomatic
          ? '<div class="muted small-text"><span class="pulse-dot"></span>Nunggu pembayaran, dicek sendiri tiap beberapa detik.</div>'
          : proofForm()}
        <div class="row actions">
          <button type="button" class="button small" data-action="check-order">Udah bayar? Cek status</button>
          <button type="button" class="button small secondary danger-text" data-action="cancel-order">Batalin pesanan</button>
        </div>
        <details class="invoice-details"><summary>Lihat invoice</summary>${invoiceHtml(order)}</details>
      </div>`;
    function refreshCountdown() {
      const countdownElement = findPart('countdown');
      if (!countdownElement || !order.expiredAt) return;
      const secondsLeft = Math.max(0, Math.round((new Date(order.expiredAt).getTime() - Date.now()) / 1000));
      const hoursLeft = Math.floor(secondsLeft / 3600);
      const minutesLeft = Math.floor((secondsLeft % 3600) / 60);
      countdownElement.textContent = secondsLeft <= 0
        ? 'Waktunya habis'
        : `Sisa waktu ${hoursLeft ? hoursLeft + ':' + String(minutesLeft).padStart(2, '0') : minutesLeft}:${String(secondsLeft % 60).padStart(2, '0')}`;
    }
    refreshCountdown();
    countdownTimer = setInterval(refreshCountdown, 1000);
    if (isAutomatic) checkTimer = setInterval(() => { if (document.visibilityState === 'visible') checkOrder(order.orderId, false); }, 5000);
    orderSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // cek status pesanan. Render ulang cuma kalau statusnya berubah.
  async function checkOrder(orderId, showWaiting) {
    const checkResult = await YannApi.request('/account/premium/orders/' + encodeURIComponent(orderId));
    if (!checkResult.ok) return YannApi.showToast(checkResult.data.message || 'Gagal ngecek pesanan.');
    const order = checkResult.data.order;
    if (order.status === findPart('order').dataset.status) {
      if (!showWaiting) return;
      if (order.status === 'checking') return YannApi.showToast('Buktinya masih dicek. Sabar bentar ya.');
      if (order.status === 'cancelled') return YannApi.showToast('Belum ada pembayaran masuk buat pesanan ini.');
      return YannApi.showToast('Pembayarannya belum masuk nih. Tunggu sebentar lagi ya.');
    }
    renderOrder(order);
    findPart('premium-state').textContent = premiumText(checkResult.data.premium);
    loadPage(false);
  }

  async function cancelCurrentOrder() {
    const orderId = findPart('order').dataset.orderId;
    const confirmed = await YannApi.askConfirm(`Pesanan ${orderId} bakal dibatalin. Kalau udah telanjur bayar, jangan dibatalin ya, tekan Cek status aja.`, {
      title: 'Batalin pesanan?', confirmText: 'Batalin', cancelText: 'Nggak jadi', danger: true
    });
    if (!confirmed) return;
    const cancelResult = await YannApi.request('/account/premium/orders/' + encodeURIComponent(orderId) + '/cancel', { method: 'POST', body: {} });
    if (!cancelResult.ok) {
      YannApi.showToast(cancelResult.data.message || 'Gagal batalin pesanan.');
      return checkOrder(orderId, false);
    }
    YannApi.showToast('Pesanannya udah dibatalin.');
    renderOrder(cancelResult.data.order);
    loadPage(false);
  }

  async function loadPage(openLatest) {
    const premiumResult = await YannApi.request('/account/premium');
    if (!premiumResult.ok) {
      findPart('premium-state').textContent = premiumResult.data.message || 'Gagal ngambil data. Coba refresh.';
      return;
    }
    const premiumData = premiumResult.data;
    availableMethods = premiumData.methods;
    findPart('premium-state').textContent = premiumText(premiumData.premium);
    findPart('test-note').hidden = !premiumData.testMode;
    renderPackages(premiumData.packages);
    renderHistory(premiumData.orders);
    const openOrder = premiumData.orders.find((order) => OPEN_STATUSES.includes(order.status));
    openOrderId = openOrder ? openOrder.orderId : '';
    if (openLatest && openOrder) openOrderById(openOrder.orderId);
  }

  async function openOrderById(orderId) {
    const orderResult = await YannApi.request('/account/premium/orders/' + encodeURIComponent(orderId));
    if (!orderResult.ok) return YannApi.showToast(orderResult.data.message || 'Pesanannya nggak kebuka.');
    renderOrder(orderResult.data.order);
  }

  document.addEventListener('click', async (clickEvent) => {
    // ganti durasi di kartu rank. Kalau kartu ini lagi dipilih, pilihan bayarnya ikut pindah.
    const optionButton = clickEvent.target.closest('[data-package-option]');
    if (optionButton) {
      const previousOptionId = chosenOptionByTier[optionButton.dataset.tier];
      const cardWasChosen = Boolean(chosenPackageId) && allPackages.some((premiumPackage) =>
        premiumPackage.id === chosenPackageId && premiumPackage.tier === optionButton.dataset.tier);
      chosenOptionByTier[optionButton.dataset.tier] = optionButton.dataset.packageOption;
      if (cardWasChosen && previousOptionId !== optionButton.dataset.packageOption) chosenPackageId = optionButton.dataset.packageOption;
      renderPackages(allPackages);
      return;
    }

    const packageButton = clickEvent.target.closest('[data-package-id]');
    if (packageButton) return showMethodPicker(packageButton.dataset.packageId);

    const methodButton = clickEvent.target.closest('[data-method]');
    if (methodButton) {
      methodButton.disabled = true;
      const orderResult = await YannApi.request('/account/premium/orders', { method: 'POST', body: { packageId: chosenPackageId, method: methodButton.dataset.method } });
      methodButton.disabled = false;
      if (!orderResult.ok) {
        YannApi.showToast(orderResult.data.message || 'Pesanannya gagal dibuat.');
        if (orderResult.data.error === 'ORDER_STILL_OPEN') { findPart('methods').hidden = true; loadPage(true); }
        return;
      }
      openOrderId = orderResult.data.order.orderId;
      findPart('methods').hidden = true;
      renderOrder(orderResult.data.order);
      return loadPage(false);
    }

    const openButton = clickEvent.target.closest('[data-open-order]');
    if (openButton) return openOrderById(openButton.dataset.openOrder);

    const copyButton = clickEvent.target.closest('[data-copy]');
    if (copyButton) {
      await navigator.clipboard.writeText(copyButton.dataset.copy).catch(() => {});
      return YannApi.showToast('Udah disalin.');
    }

    if (clickEvent.target.closest('[data-action="check-order"]')) checkOrder(findPart('order').dataset.orderId, true);
    if (clickEvent.target.closest('[data-action="cancel-order"]')) cancelCurrentOrder();
  });

  // Cek invoice: buka pesanan sendiri pakai kode
  findPart('invoice-form').addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const orderCode = submitEvent.target.elements.orderCode.value.trim().toUpperCase();
    if (!/^[A-Z0-9]{4,40}$/.test(orderCode)) return YannApi.showToast('Kodenya huruf & angka aja, contoh YPZL3BVPQKS6.');
    const invoiceResult = await YannApi.request('/account/premium/orders/' + encodeURIComponent(orderCode));
    if (!invoiceResult.ok) return YannApi.showToast(invoiceResult.status === 404 ? 'Invoice dengan kode itu nggak ada di akun kamu.' : (invoiceResult.data.message || 'Gagal ngecek invoice.'));
    renderOrder(invoiceResult.data.order);
  });

  document.addEventListener('submit', async (submitEvent) => {
    if (!submitEvent.target.matches('[data-part="proof-form"]')) return;
    submitEvent.preventDefault();
    const submitButton = submitEvent.target.querySelector('button[type="submit"]');
    let imageDataUrl;
    try {
      imageDataUrl = await YannApi.readImageForUpload(submitEvent.target.elements.proof.files[0]);
    } catch (error) {
      return YannApi.showToast(error.message);
    }
    submitButton.disabled = true;
    submitButton.textContent = 'Lagi ngirim…';
    const orderId = findPart('order').dataset.orderId;
    const proofResult = await YannApi.request(`/account/premium/orders/${encodeURIComponent(orderId)}/proof`, { method: 'POST', body: { image: imageDataUrl } });
    submitButton.disabled = false;
    submitButton.textContent = 'Kirim bukti';
    if (!proofResult.ok) return YannApi.showToast(proofResult.data.message || 'Buktinya gagal dikirim. Coba lagi.');
    renderOrder(proofResult.data.order);
    loadPage(false);
  });

  loadPage(true);
})();
