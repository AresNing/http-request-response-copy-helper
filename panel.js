const requestList = document.getElementById('request-list');
const detailText = document.getElementById('detail-text');
const detailContent = document.getElementById('detail-content');
const detailEmpty = document.getElementById('detail-empty');
const btnCopyAll = document.getElementById('btnCopyAll');
const btnClear = document.getElementById('btnClear');
const filterInput = document.getElementById('filterInput');

const entries = [];
let selectedId = null;

function formatJSON(text) {
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch (_) {
    return text;
  }
}

function buildCurl(entry) {
  const req = entry.request;
  let curl = `curl -X ${req.method} '${req.url}'`;

  const skipHeaders = new Set([
    'host', 'content-length', 'connection', 'accept-encoding',
    'user-agent', 'origin', 'referer', 'sec-fetch-site',
    'sec-fetch-mode', 'sec-fetch-dest'
  ]);

  for (const h of req.headers) {
    if (!skipHeaders.has(h.name.toLowerCase())) {
      curl += ` \\\n  -H '${h.name}: ${h.value}'`;
    }
  }

  if (req.postData && req.postData.text) {
    const body = req.postData.text;
    if (req.postData.mimeType && req.postData.mimeType.includes('json')) {
      curl += ` \\\n  --data-raw '${body}'`;
    } else {
      curl += ` \\\n  --data-raw '${body}'`;
    }
  }

  return curl;
}

function buildOutput(entry) {
  const curl = buildCurl(entry);
  const body = formatJSON(entry.responseBody || '');
  return `${curl}\n\n# Response:\n${body}`;
}

function getLastPathSegment(url) {
  try {
    const pathname = new URL(url).pathname;
    const segments = pathname.split('/').filter(Boolean);
    return segments[segments.length - 1] || pathname || url;
  } catch (_) {
    return url;
  }
}

function renderList() {
  const filter = filterInput.value.toLowerCase().trim();
  requestList.innerHTML = '';
  for (const entry of entries) {
    if (filter && !entry.request.url.toLowerCase().includes(filter) && !entry.request.method.toLowerCase().includes(filter)) {
      continue;
    }
    const req = entry.request;
    const div = document.createElement('div');
    div.className = 'request-item' + (entry.id === selectedId ? ' selected' : '');
    div.innerHTML = `<span class="req-method ${req.method}">${req.method}</span><span class="req-url">${getLastPathSegment(req.url)}</span>`;
    div.title = req.url;
    div.dataset.id = entry.id;
    div.addEventListener('click', () => selectEntry(entry.id));
    requestList.appendChild(div);
  }
  requestList.scrollTop = 0;
}

filterInput.addEventListener('input', renderList);

function selectEntry(id) {
  selectedId = id;
  const entry = entries.find(e => e.id === id);
  if (!entry) return;

  detailEmpty.style.display = 'none';
  detailContent.style.display = 'flex';
  detailText.value = buildOutput(entry);
  btnCopyAll.disabled = false;

  document.querySelectorAll('.request-item').forEach(el => {
    el.classList.toggle('selected', el.dataset.id === String(id));
  });
}

btnCopyAll.addEventListener('click', async () => {
  const entry = entries.find(e => e.id === selectedId);
  if (!entry) return;

  const curl = buildCurl(entry);
  const body = formatJSON(entry.responseBody || '');
  const full = `${curl}\n\n# Response:\n${body}`;

  try {
    await navigator.clipboard.writeText(full);
    const orig = btnCopyAll.textContent;
    btnCopyAll.textContent = '✓ Copied!';
    setTimeout(() => { btnCopyAll.textContent = orig; }, 1500);
  } catch (err) {
    alert('Copy failed: ' + err.message);
  }
});

btnClear.addEventListener('click', () => {
  entries.length = 0;
  selectedId = null;
  detailEmpty.style.display = 'flex';
  detailContent.style.display = 'none';
  btnCopyAll.disabled = true;
  renderList();
});

chrome.devtools.network.onRequestFinished.addListener(harEntry => {
  harEntry.getContent((content) => {
    entries.unshift({
      id: Date.now() + '_' + Math.random().toString(36).slice(2, 8),
      request: harEntry.request,
      responseBody: content
    });
    renderList();
    if (entries.length === 1) {
      selectEntry(entries[0].id);
    }
  });
});
