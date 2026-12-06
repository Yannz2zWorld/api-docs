'use strict';
// Halaman Docs: daftar endpoint per kategori, cari, dan coba langsung dari browser.
(async function () {
  const searchInput = document.querySelector('[data-part="search"]');
  const categoryContainer = document.querySelector('[data-part="categories"]');
  const endpointList = document.querySelector('[data-part="endpoint-list"]');
  let allEndpoints = [];
  let chosenCategory = 'Semua';

  YannApi.setupTopbar().then((account) => { if (account) YannApi.startPresence(); });

  function renderCategories() {
    const categoryNames = ['Semua', ...new Set(allEndpoints.map((endpoint) => endpoint.category))];
    categoryContainer.innerHTML = categoryNames.map((categoryName) =>
      `<button type="button" class="${categoryName === chosenCategory ? 'active' : ''}" data-category="${YannApi.escapeText(categoryName)}">${YannApi.escapeText(categoryName)}</button>`
    ).join('');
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
          <span class="badge ${endpoint.premium ? 'accent' : ''}">${endpoint.premium ? 'Premium' : YannApi.escapeText(endpoint.category)}</span>
        </summary>
        <p class="muted small-text">${YannApi.escapeText(endpoint.description)}</p>
        ${endpoint.premium ? '<p class="small-text">Khusus Premium: tambahkan <code>apikey=KEY</code>. Dari browser cukup login dengan akun Premium.</p>' : ''}
        <form data-form="try">${parameterFields || '<p class="muted small-text">Tanpa parameter.</p>'}
          <div class="row"><button class="button small" type="submit">Coba</button><button class="button small secondary" type="button" data-action="copy-link">Salin link</button></div>
        </form>
        <pre class="code" data-part="result" hidden></pre>
      </details>`;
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
      : '<div class="card section empty">Tidak ada yang cocok.</div>';
  }

  function makeRequestUrl(endpoint, formElement) {
    const requestUrl = new URL(endpoint.path, location.origin);
    if (endpoint.method === 'GET') {
      for (const inputElement of formElement.querySelectorAll('input')) {
        if (inputElement.value.trim()) requestUrl.searchParams.set(inputElement.name, inputElement.value.trim());
      }
    }
    return requestUrl.toString();
  }

  endpointList.addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const cardElement = submitEvent.target.closest('[data-index]');
    const endpoint = allEndpoints[Number(cardElement.dataset.index)];
    const resultElement = cardElement.querySelector('[data-part="result"]');
    const formValues = {};
    for (const inputElement of submitEvent.target.querySelectorAll('input')) if (inputElement.value.trim()) formValues[inputElement.name] = inputElement.value.trim();
    resultElement.hidden = false;
    resultElement.textContent = 'Memuat…';
    const result = endpoint.method === 'POST'
      ? await YannApi.request(endpoint.path, { method: 'POST', body: formValues })
      : await YannApi.request(makeRequestUrl(endpoint, submitEvent.target));
    resultElement.textContent = JSON.stringify(result.data, null, 2);
  });

  endpointList.addEventListener('click', async (clickEvent) => {
    const copyButton = clickEvent.target.closest('[data-action="copy-link"]');
    if (!copyButton) return;
    const cardElement = copyButton.closest('[data-index]');
    const endpoint = allEndpoints[Number(cardElement.dataset.index)];
    try {
      await navigator.clipboard.writeText(makeRequestUrl(endpoint, cardElement.querySelector('form')));
      YannApi.showToast('Link-nya udah disalin');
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

  const endpointResult = await YannApi.request('/api/endpoints');
  allEndpoints = endpointResult.ok ? endpointResult.data.endpoints : [];
  renderCategories();
  renderEndpoints();
})();
