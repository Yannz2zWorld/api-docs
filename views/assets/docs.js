'use strict';
// Halaman Docs: daftar endpoint, cari, dan coba langsung.
// Endpoint Premium dikunci buat yang belum Premium. Buat yang Premium, apikey-nya
// otomatis masuk ke contoh URL (tombol Coba cukup pakai sesi login).
(async function () {
  const searchInput = document.querySelector('[data-part="search"]');
  const categoryContainer = document.querySelector('[data-part="categories"]');
  const endpointList = document.querySelector('[data-part="endpoint-list"]');
  let allEndpoints = [];
  let chosenCategory = 'Semua';
  let isLoggedIn = false;
  let userPremium = { isPremium: false, isOwner: false, tier: 'FREE' };
  let userApiKey = '';

  // daftar kategori di kiri, lengkap sama jumlah endpoint-nya. Urutannya ngikut server (A-Z).
  function renderCategories() {
    const categoryCounts = new Map([['Semua', allEndpoints.length]]);
    for (const endpoint of allEndpoints) categoryCounts.set(endpoint.category, (categoryCounts.get(endpoint.category) || 0) + 1);
    categoryContainer.innerHTML = [...categoryCounts].map(([categoryName, endpointCount]) =>
      `<button type="button" class="${categoryName === chosenCategory ? 'active' : ''}" data-category="${YannApi.escapeText(categoryName)}"><span>${YannApi.escapeText(categoryName)}</span><span class="category-total">${endpointCount}</span></button>`
    ).join('');
  }

  const TIER_ORDER = ['PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM'];

  // kebuka kalau rank user >= rank minimal endpoint
  function isLocked(endpoint) {
    if (!endpoint.premium || userPremium.isOwner) return false;
    return !userPremium.isPremium || TIER_ORDER.indexOf(userPremium.tier) < TIER_ORDER.indexOf(endpoint.requiredTier);
  }

  function tierLabel(endpoint) {
    return endpoint.requiredTier === 'PREMIUM' ? 'Premium' : `${endpoint.requiredTier}+`;
  }

  // ikon gembok (bentuknya sama kayak gembok di Chrome), dipake di badge & keterangan
  const LOCK_ICON = '<svg class="lock-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"/></svg>';

  // keterangan singkat endpoint yang dikunci
  function lockedHtml(endpoint) {
    const planText = endpoint.requiredTier === 'PREMIUM' ? 'member Premium' : `rank ${endpoint.requiredTier} ke atas`;
    return isLoggedIn
      ? `<div class="locked"><p class="locked-title">${LOCK_ICON}Locked</p><p class="small-text muted">Khusus ${planText}.</p><a class="button small" href="/price">Lihat paket</a></div>`
      : `<div class="locked"><p class="locked-title">${LOCK_ICON}Locked</p><p class="small-text muted">Khusus ${planText}. Masuk dulu ya.</p><a class="button small" href="/?next=/docs">Masuk</a></div>`;
  }

  // kartu cuma bikin judulnya dulu. Isinya (form, URL, cURL) baru dibikin pas kartu dibuka,
  // biar 1000-an endpoint nggak bikin halaman berat.
  function makeEndpointCard(endpoint, endpointIndex) {
    return `
      <details class="card section endpoint${isLocked(endpoint) ? ' is-locked' : ''}" data-index="${endpointIndex}">
        <summary class="list-item">
          <span class="method ${endpoint.method === 'POST' ? 'post' : ''}">${endpoint.method}</span>
          <span class="list-main"><span class="list-title">${YannApi.escapeText(endpoint.name)}</span><br><span class="endpoint-path">${YannApi.escapeText(endpoint.path)}</span></span>
          ${isLocked(endpoint) || (endpoint.premium && userPremium.isOwner)
            ? `<span class="badge badge-locked">${LOCK_ICON}Locked</span>`
            : `<span class="badge ${endpoint.premium ? 'accent' : ''}">${endpoint.premium ? tierLabel(endpoint) : YannApi.escapeText(endpoint.category)}</span>`}
        </summary>
        <div data-part="card-body"></div>
      </details>`;
  }

  function makeEndpointBody(endpoint) {
    const parameterFields = endpoint.parameters.map((parameter) => `
      <label class="field">${YannApi.escapeText(parameter.name)}${parameter.required ? ' *' : ''}${parameter.description ? ` <span class="muted">· ${YannApi.escapeText(parameter.description)}</span>` : ''}
        <input class="input" name="${YannApi.escapeText(parameter.name)}" value="${YannApi.escapeText(parameter.example || '')}">
      </label>`).join('');
    return `
        <p class="muted small-text">${YannApi.escapeText(endpoint.description)}</p>
        ${isLocked(endpoint) ? lockedHtml(endpoint) : `
        ${endpoint.premium && userPremium.isOwner ? `<p class="owner-note small-text">${LOCK_ICON}Locked buat user biasa. Kamu Developer, jadi tetap bisa akses.</p>` : ''}
        <form data-form="try">${parameterFields || '<p class="muted small-text">Nggak ada parameter.</p>'}
          <div class="row"><button class="button small" type="submit">Coba</button><button class="button small secondary" type="button" data-action="copy-link">Salin URL</button></div>
        </form>
        <div class="code example-url" data-part="example-url">${YannApi.escapeText(makeExampleUrl(endpoint, null))}</div>
        <pre class="code code-sample" data-part="code-sample">${YannApi.escapeText(makeCodeSample(endpoint, null))}</pre>
        <button class="button small secondary" type="button" data-action="copy-code">Salin kode</button>`}
        <pre class="code" data-part="result" hidden></pre>
        <div class="media-preview" data-part="media" hidden></div>`;
  }

  // isi body POST: dari form kalau ada, kalau nggak dari contoh parameter
  function readPostBody(endpoint, formElement) {
    const postBody = {};
    if (formElement) {
      for (const inputElement of formElement.querySelectorAll('input')) if (inputElement.value.trim()) postBody[inputElement.name] = inputElement.value.trim();
    } else {
      for (const parameter of endpoint.parameters) if (parameter.example) postBody[parameter.name] = parameter.example;
    }
    return postBody;
  }

  // contoh cURL, ikut berubah waktu parameter diketik
  function makeCodeSample(endpoint, formElement) {
    const sampleUrl = new URL(makeExampleUrl(endpoint, formElement)).toString();
    const isPost = endpoint.method === 'POST';
    const bodyText = JSON.stringify(readPostBody(endpoint, formElement), null, 2);
    return isPost
      ? `curl -X POST "${sampleUrl}" \\\n  -H "Content-Type: application/json" \\\n  -d '${bodyText.replace(/'/g, "'\\''")}'`
      : `curl -X GET "${sampleUrl}"`;
  }

  // jenis media dari ekstensi link, tipe file (mime) di sebelahnya, atau nama key-nya
  function readMediaKind(mediaLink, fieldName, mimeType) {
    if (mimeType) {
      if (mimeType.startsWith('image/')) return 'image';
      if (mimeType.startsWith('video/')) return 'video';
      if (mimeType.startsWith('audio/')) return 'audio';
      return 'file';
    }
    const linkPath = new URL(mediaLink).pathname.toLowerCase();
    if (/\.(jpe?g|png|gif|webp|bmp|svg|avif)$/.test(linkPath)) return 'image';
    if (/\.(mp4|webm|mov|m4v|mkv)$/.test(linkPath)) return 'video';
    if (/\.(mp3|ogg|oga|wav|m4a|opus|aac|flac)$/.test(linkPath)) return 'audio';
    if (/\.(pdf|zip|rar|7z|apk|txt|docx?|xlsx?|pptx?)$/.test(linkPath)) return 'file';
    // link tanpa ekstensi (misal CDN TikTok): jenisnya ada di query, contoh mime_type=video_mp4
    const linkQuery = new URL(mediaLink).search.toLowerCase();
    if (/(mime_type|mime|type)=video/.test(linkQuery)) return 'video';
    if (/(mime_type|mime|type)=audio/.test(linkQuery)) return 'audio';
    if (/(mime_type|mime|type)=image/.test(linkQuery)) return 'image';
    if (/image|img|thumb|avatar|cover|photo|icon|banner|poster|picture/i.test(fieldName)) return 'image';
    if (/video|mp4|^(hd|sd|nowm|wm|hdplay|wmplay)$/i.test(fieldName)) return 'video';
    if (/audio|music|mp3|sound|play/i.test(fieldName)) return 'audio';
    if (/download|file|dl|direct/i.test(fieldName)) return 'file';
    return '';
  }

  function collectMedia(resultValue, fieldName, foundMedia) {
    if (foundMedia.length >= 60 || resultValue === null || resultValue === undefined) return;
    if (typeof resultValue === 'string') {
      if (!/^https?:/i.test(resultValue) || foundMedia.some((mediaItem) => mediaItem.link === resultValue)) return;
      let mediaKind = '';
      try { mediaKind = readMediaKind(resultValue, fieldName, ''); } catch { return; }
      if (mediaKind) foundMedia.push({ link: resultValue, kind: mediaKind });
      return;
    }
    if (Array.isArray(resultValue)) {
      for (const listItem of resultValue) collectMedia(listItem, fieldName, foundMedia);
      return;
    }
    if (typeof resultValue === 'object') {
      // hasil upload CDN: { url, type: 'image/png' }
      if (typeof resultValue.url === 'string' && typeof resultValue.type === 'string' && resultValue.type.includes('/') && /^https?:/i.test(resultValue.url)) {
        if (!foundMedia.some((mediaItem) => mediaItem.link === resultValue.url)) foundMedia.push({ link: resultValue.url, kind: readMediaKind(resultValue.url, 'url', resultValue.type) });
      }
      for (const [childName, childValue] of Object.entries(resultValue)) collectMedia(childValue, childName, foundMedia);
    }
  }

  // dibikin pakai createElement (bukan innerHTML) biar link dari hasil API nggak bisa nyisipin HTML
  // selain downloader cuma 1 per jenis (1 gambar, 1 video, 1 audio, 1 file), biar nggak dobel
  function renderMedia(mediaContainer, responseData, endpoint) {
    mediaContainer.replaceChildren();
    let foundMedia = [];
    collectMedia(responseData && responseData.result, 'result', foundMedia);
    const isDownloader = endpoint.category === 'Downloader' || endpoint.path.startsWith('/api/download/') || endpoint.path.startsWith('/api/downloader/');
    if (!isDownloader) foundMedia = foundMedia.filter((mediaItem, mediaIndex) => foundMedia.findIndex((otherItem) => otherItem.kind === mediaItem.kind) === mediaIndex);
    else foundMedia = foundMedia.slice(0, 20);
    mediaContainer.hidden = !foundMedia.length;
    for (const mediaItem of foundMedia) {
      let mediaElement;
      if (mediaItem.kind === 'image') {
        mediaElement = document.createElement('a');
        mediaElement.href = mediaItem.link;
        mediaElement.target = '_blank';
        mediaElement.rel = 'noopener noreferrer';
        const imageElement = document.createElement('img');
        imageElement.src = mediaItem.link;
        imageElement.loading = 'lazy';
        imageElement.alt = 'hasil gambar';
        mediaElement.append(imageElement);
      } else if (mediaItem.kind === 'video' || mediaItem.kind === 'audio') {
        mediaElement = document.createElement(mediaItem.kind);
        mediaElement.src = mediaItem.link;
        mediaElement.controls = true;
        mediaElement.preload = 'metadata';
      } else {
        mediaElement = document.createElement('a');
        mediaElement.className = 'button small secondary';
        mediaElement.href = mediaItem.link;
        mediaElement.target = '_blank';
        mediaElement.rel = 'noopener noreferrer';
        mediaElement.textContent = 'Unduh file';
      }
      mediaContainer.append(mediaElement);
    }
  }

  function renderEndpoints() {
    const searchText = searchInput.value.trim().toLowerCase();
    const shownEndpoints = allEndpoints
      .map((endpoint, endpointIndex) => ({ endpoint, endpointIndex }))
      .filter(({ endpoint }) => chosenCategory === 'Semua' || endpoint.category === chosenCategory)
      .filter(({ endpoint }) => !searchText || `${endpoint.name} ${endpoint.path} ${endpoint.description}`.toLowerCase().includes(searchText));
    if (!allEndpoints.length) {
      endpointList.innerHTML = '<div class="card section empty">Belum ada endpoint.<br><span class="small-text">Endpoint baru akan muncul di sini.</span></div>';
      return;
    }
    // pas lihat "Semua", tiap kategori dikasih judul biar kelihatan batasnya
    let previousCategory = '';
    endpointList.innerHTML = shownEndpoints.length
      ? shownEndpoints.map(({ endpoint, endpointIndex }) => {
          const headingHtml = chosenCategory === 'Semua' && endpoint.category !== previousCategory
            ? `<h2 class="category-heading">${YannApi.escapeText(endpoint.category)}</h2>`
            : '';
          previousCategory = endpoint.category;
          return headingHtml + makeEndpointCard(endpoint, endpointIndex);
        }).join('')
      : '<div class="card section empty">Nggak ada yang cocok.</div>';
  }

  function makeRequestUrl(endpoint, formElement) {
    const requestUrl = new URL(endpoint.path, location.origin);
    if (endpoint.method === 'GET' && formElement) {
      for (const inputElement of formElement.querySelectorAll('input')) {
        if (inputElement.value.trim()) requestUrl.searchParams.set(inputElement.name, inputElement.value.trim());
      }
    }
    return requestUrl.toString();
  }

  // URL buat dipakai di luar browser: endpoint Premium otomatis ditempel apikey milik user.
  function makeExampleUrl(endpoint, formElement) {
    const exampleUrl = new URL(makeRequestUrl(endpoint, formElement));
    if (endpoint.method === 'GET' && !formElement) {
      for (const parameter of endpoint.parameters) if (parameter.example) exampleUrl.searchParams.set(parameter.name, parameter.example);
    }
    if (endpoint.premium) exampleUrl.searchParams.set('apikey', userApiKey || 'BIKIN_DULU_DI_HOME');
    return decodeURIComponent(exampleUrl.toString());
  }

  endpointList.addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const cardElement = submitEvent.target.closest('[data-index]');
    const endpoint = allEndpoints[Number(cardElement.dataset.index)];
    const resultElement = cardElement.querySelector('[data-part="result"]');
    const formValues = {};
    for (const inputElement of submitEvent.target.querySelectorAll('input')) if (inputElement.value.trim()) formValues[inputElement.name] = inputElement.value.trim();
    resultElement.hidden = false;
    resultElement.textContent = 'Bentar…';
    const result = endpoint.method === 'POST'
      ? await YannApi.request(endpoint.path, { method: 'POST', body: formValues })
      : await YannApi.request(makeRequestUrl(endpoint, submitEvent.target));
    resultElement.textContent = JSON.stringify(result.data, null, 2);
    renderMedia(cardElement.querySelector('[data-part="media"]'), result.data, endpoint);
  });

  endpointList.addEventListener('click', async (clickEvent) => {
    const copyCodeButton = clickEvent.target.closest('[data-action="copy-code"]');
    if (copyCodeButton) {
      try {
        await navigator.clipboard.writeText(copyCodeButton.closest('[data-index]').querySelector('[data-part="code-sample"]').textContent);
        YannApi.showToast('Kodenya udah disalin');
      } catch {
        YannApi.showToast('Gagal nyalin');
      }
      return;
    }
    const copyButton = clickEvent.target.closest('[data-action="copy-link"]');
    if (!copyButton) return;
    const cardElement = copyButton.closest('[data-index]');
    const endpoint = allEndpoints[Number(cardElement.dataset.index)];
    try {
      await navigator.clipboard.writeText(makeExampleUrl(endpoint, cardElement.querySelector('form')));
      YannApi.showToast('URL-nya udah disalin');
    } catch {
      YannApi.showToast('Gagal nyalin');
    }
  });

  categoryContainer.addEventListener('click', (clickEvent) => {
    const categoryButton = clickEvent.target.closest('[data-category]');
    if (!categoryButton) return;
    chosenCategory = categoryButton.dataset.category;
    renderCategories();
    renderEndpoints();
    // kalau daftarnya udah kescroll lewat, balik ke atas daftar biar isi kategori langsung kelihatan
    if (endpointList.getBoundingClientRect().top < 0) endpointList.scrollIntoView({ block: 'start' });
  });
  // isi kartu dibikin sekali, pas pertama dibuka ('toggle' nggak naik ke atas, jadi ditangkep di fase capture)
  endpointList.addEventListener('toggle', (toggleEvent) => {
    const cardElement = toggleEvent.target;
    if (!cardElement.open || !cardElement.matches('details.endpoint')) return;
    const cardBody = cardElement.querySelector('[data-part="card-body"]');
    if (!cardBody.childElementCount) cardBody.innerHTML = makeEndpointBody(allEndpoints[Number(cardElement.dataset.index)]);
  }, true);
  // pencarian nunggu jeda ngetik sebentar, biar daftar nggak digambar ulang tiap huruf
  let searchTimer = null;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => requestAnimationFrame(renderEndpoints), 150);
  });
  // Contoh URL ikut berubah waktu parameter diketik.
  endpointList.addEventListener('input', (inputEvent) => {
    const cardElement = inputEvent.target.closest('[data-index]');
    const exampleElement = cardElement && cardElement.querySelector('[data-part="example-url"]');
    if (!exampleElement) return;
    const endpoint = allEndpoints[Number(cardElement.dataset.index)];
    const formElement = cardElement.querySelector('form');
    exampleElement.textContent = makeExampleUrl(endpoint, formElement);
    cardElement.querySelector('[data-part="code-sample"]').textContent = makeCodeSample(endpoint, formElement);
  });

  const account = await YannApi.setupTopbar();
  // daftar endpoint cuma kebuka buat yang udah login (biar nggak gampang di-scrape)
  if (!account) {
    categoryContainer.hidden = true;
    endpointList.innerHTML = '<div class="card section empty">Masuk dulu buat lihat daftar endpoint.<br><span class="small-text">Daftarnya cuma kebuka buat yang udah login.</span><br><a class="button small" href="/?next=/docs">Masuk</a></div>';
    return;
  }
  isLoggedIn = true;
  YannApi.startPresence();
  const keyResult = await YannApi.request('/account/api-key');
  if (keyResult.ok) {
    userPremium = keyResult.data.premium;
    userApiKey = keyResult.data.apiKey && keyResult.data.apiKey.plainKey ? keyResult.data.apiKey.plainKey : '';
  }

  const endpointResult = await YannApi.request('/api/endpoints');
  allEndpoints = endpointResult.ok ? endpointResult.data.endpoints : [];
  // daftar dari server udah tanpa yang disembunyiin, dihapus, & clone
  document.querySelector('[data-part="total-count"]').textContent = allEndpoints.length.toLocaleString('id-ID');
  document.querySelector('[data-part="category-count"]').textContent = new Set(allEndpoints.map((endpoint) => endpoint.category)).size.toLocaleString('id-ID');
  renderCategories();
  renderEndpoints();
})();
