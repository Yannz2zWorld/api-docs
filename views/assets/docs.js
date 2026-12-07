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

  function renderCategories() {
    const categoryNames = ['Semua', ...new Set(allEndpoints.map((endpoint) => endpoint.category))];
    categoryContainer.innerHTML = categoryNames.map((categoryName) =>
      `<button type="button" class="${categoryName === chosenCategory ? 'active' : ''}" data-category="${YannApi.escapeText(categoryName)}">${YannApi.escapeText(categoryName)}</button>`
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

  function lockedHtml(endpoint) {
    const tierText = endpoint.requiredTier === 'PREMIUM' ? 'Premium' : `rank ${endpoint.requiredTier} ke atas`;
    return isLoggedIn
      ? `<div class="locked"><p class="small-text">Endpoint ini khusus ${tierText}.</p><a class="button small" href="/price">Lihat paket</a></div>`
      : `<div class="locked"><p class="small-text">Endpoint ini khusus ${tierText}. Masuk dulu ya.</p><a class="button small" href="/?next=/docs">Masuk</a></div>`;
  }

  function makeEndpointCard(endpoint, endpointIndex) {
    const parameterFields = endpoint.parameters.map((parameter) => `
      <label class="field">${YannApi.escapeText(parameter.name)}${parameter.required ? ' *' : ''}${parameter.description ? ` <span class="muted">· ${YannApi.escapeText(parameter.description)}</span>` : ''}
        <input class="input" name="${YannApi.escapeText(parameter.name)}" value="${YannApi.escapeText(parameter.example || '')}">
      </label>`).join('');
    return `
      <details class="card section endpoint" data-index="${endpointIndex}">
        <summary class="list-item">
          <span class="method ${endpoint.method === 'POST' ? 'post' : ''}">${endpoint.method}</span>
          <span class="list-main"><span class="list-title">${YannApi.escapeText(endpoint.name)}</span><br><span class="endpoint-path">${YannApi.escapeText(endpoint.path)}</span></span>
          <span class="badge ${endpoint.premium ? 'accent' : ''}">${endpoint.premium ? (isLocked(endpoint) ? '🔒 ' : '') + tierLabel(endpoint) : YannApi.escapeText(endpoint.category)}</span>
        </summary>
        <p class="muted small-text">${YannApi.escapeText(endpoint.description)}</p>
        ${isLocked(endpoint) ? lockedHtml(endpoint) : `
        <form data-form="try">${parameterFields || '<p class="muted small-text">Nggak ada parameter.</p>'}
          <div class="row"><button class="button small" type="submit">Coba</button><button class="button small secondary" type="button" data-action="copy-link">Salin URL</button></div>
        </form>
        <div class="code example-url" data-part="example-url">${YannApi.escapeText(makeExampleUrl(endpoint, null))}</div>
        <div class="chips code-tabs" data-part="code-tabs" data-language="curl">${CODE_LANGUAGES.map(([languageKey, languageName]) =>
          `<button type="button" class="${languageKey === 'curl' ? 'active' : ''}" data-language="${languageKey}">${languageName}</button>`).join('')}</div>
        <pre class="code code-sample" data-part="code-sample">${YannApi.escapeText(makeCodeSample(endpoint, null, 'curl'))}</pre>
        <button class="button small secondary" type="button" data-action="copy-code">Salin kode</button>`}
        <pre class="code" data-part="result" hidden></pre>
        <div class="media-preview" data-part="media" hidden></div>
      </details>`;
  }

  const CODE_LANGUAGES = [['curl', 'cURL'], ['python', 'Python'], ['node', 'Node.js'], ['php', 'PHP'], ['javascript', 'JavaScript']];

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

  function makeCodeSample(endpoint, formElement, language) {
    const sampleUrl = new URL(makeExampleUrl(endpoint, formElement)).toString();
    const isPost = endpoint.method === 'POST';
    const bodyText = JSON.stringify(readPostBody(endpoint, formElement), null, 2);
    if (language === 'python') {
      return isPost
        ? `import requests\n\nresponse = requests.post("${sampleUrl}", json=${bodyText})\nprint(response.json())`
        : `import requests\n\nresponse = requests.get("${sampleUrl}")\nprint(response.json())`;
    }
    if (language === 'node') {
      return isPost
        ? `const response = await fetch("${sampleUrl}", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(${bodyText.replace(/\n/g, '\n  ')})\n});\nconsole.log(await response.json());`
        : `const response = await fetch("${sampleUrl}");\nconsole.log(await response.json());`;
    }
    if (language === 'php') {
      return isPost
        ? `<?php\n$curl = curl_init("${sampleUrl}");\ncurl_setopt_array($curl, [\n  CURLOPT_RETURNTRANSFER => true,\n  CURLOPT_POST => true,\n  CURLOPT_HTTPHEADER => ["Content-Type: application/json"],\n  CURLOPT_POSTFIELDS => '${bodyText.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'\n]);\n$response = curl_exec($curl);\ncurl_close($curl);\nprint_r(json_decode($response, true));`
        : `<?php\n$response = file_get_contents("${sampleUrl}");\nprint_r(json_decode($response, true));`;
    }
    if (language === 'javascript') {
      return isPost
        ? `fetch("${sampleUrl}", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(${bodyText.replace(/\n/g, '\n  ')})\n})\n  .then((response) => response.json())\n  .then((data) => console.log(data));`
        : `fetch("${sampleUrl}")\n  .then((response) => response.json())\n  .then((data) => console.log(data));`;
    }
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
    if (/image|img|thumb|avatar|cover|photo|icon|banner|poster|picture/i.test(fieldName)) return 'image';
    if (/video|mp4/i.test(fieldName)) return 'video';
    if (/audio|music|mp3|sound|play/i.test(fieldName)) return 'audio';
    if (/download|file|dl/i.test(fieldName)) return 'file';
    return '';
  }

  function collectMedia(resultValue, fieldName, foundMedia) {
    if (foundMedia.length >= 12 || resultValue === null || resultValue === undefined) return;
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
  function renderMedia(mediaContainer, responseData) {
    mediaContainer.replaceChildren();
    const foundMedia = [];
    collectMedia(responseData && responseData.result, 'result', foundMedia);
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
    endpointList.innerHTML = shownEndpoints.length
      ? shownEndpoints.map(({ endpoint, endpointIndex }) => makeEndpointCard(endpoint, endpointIndex)).join('')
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
    renderMedia(cardElement.querySelector('[data-part="media"]'), result.data);
  });

  endpointList.addEventListener('click', async (clickEvent) => {
    const languageButton = clickEvent.target.closest('[data-part="code-tabs"] [data-language]');
    if (languageButton) {
      const cardElement = languageButton.closest('[data-index]');
      const codeTabs = cardElement.querySelector('[data-part="code-tabs"]');
      codeTabs.dataset.language = languageButton.dataset.language;
      for (const tabButton of codeTabs.querySelectorAll('button')) tabButton.classList.toggle('active', tabButton === languageButton);
      cardElement.querySelector('[data-part="code-sample"]').textContent =
        makeCodeSample(allEndpoints[Number(cardElement.dataset.index)], cardElement.querySelector('form'), languageButton.dataset.language);
      return;
    }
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
  });
  searchInput.addEventListener('input', renderEndpoints);
  // Contoh URL ikut berubah waktu parameter diketik.
  endpointList.addEventListener('input', (inputEvent) => {
    const cardElement = inputEvent.target.closest('[data-index]');
    const exampleElement = cardElement && cardElement.querySelector('[data-part="example-url"]');
    if (!exampleElement) return;
    const endpoint = allEndpoints[Number(cardElement.dataset.index)];
    const formElement = cardElement.querySelector('form');
    exampleElement.textContent = makeExampleUrl(endpoint, formElement);
    cardElement.querySelector('[data-part="code-sample"]').textContent =
      makeCodeSample(endpoint, formElement, cardElement.querySelector('[data-part="code-tabs"]').dataset.language);
  });

  const account = await YannApi.setupTopbar();
  // daftar endpoint cuma kebuka buat yang udah login (biar nggak gampang di-scrape)
  if (!account) {
    categoryContainer.innerHTML = '';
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
