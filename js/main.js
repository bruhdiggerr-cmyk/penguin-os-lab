(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const pageNames = { terminal: 'Terminal', boot: 'Boot ISO', files: 'Files', system: 'System', settings: 'Settings' };
  let activePath = '/';
  let selectedPath = null;
  let chosenFolderFs = null;

  function navigate(page) {
    if (!pageNames[page]) return;
    document.querySelectorAll('.nav-item[data-page]').forEach((button) => {
      button.classList.toggle('active', button.dataset.page === page);
    });
    document.querySelectorAll('.page-view').forEach((view) => view.classList.remove('active'));
    $('page-' + page).classList.add('active');
    $('page-title').textContent = pageNames[page];
    $('topbar-status').textContent = page === 'boot' ? 'VIRTUAL MACHINE' : page === 'terminal' ? 'SHELL DEMO' : 'LOCAL SESSION';
    if (page === 'terminal') $('input').focus();
    if (page === 'files') renderFiles();
  }

  document.querySelectorAll('.nav-item[data-page]').forEach((button) => {
    button.addEventListener('click', () => navigate(button.dataset.page));
  });

  // Small clock in the header.
  function updateClock() {
    $('clock').textContent = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
  }
  updateClock();
  window.setInterval(updateClock, 30000);

  // Terminal toolbar.
  $('clear-terminal').addEventListener('click', () => {
    $('out').replaceChildren();
    $('input').focus();
  });
  $('focus-terminal').addEventListener('click', () => $('input').focus());

  // The file browser intentionally exposes names and metadata only, never file contents.
  function shellFs() { return chosenFolderFs || window.shellFS || {}; }
  function entrySize(entry) { return typeof entry.size === 'number' ? entry.size : new Blob([entry.content || '']).size; }
  function loadChosenFolder(files) {
    const fs = { '/': { type: 'dir' } };
    Array.from(files || []).forEach((file) => {
      const rel = file.webkitRelativePath || file.name;
      const parts = rel.split('/').filter(Boolean);
      let current = '';
      parts.forEach((part, index) => {
        current += '/' + part;
        if (index < parts.length - 1) {
          if (!fs[current]) fs[current] = { type: 'dir' };
        } else {
          fs[current] = { type: 'file', size: file.size };
        }
      });
    });
    chosenFolderFs = fs;
    activePath = '/';
    selectedPath = null;
    renderFiles();
    renderDetails(null);
  }
  function baseName(path) { return path === '/' ? '/' : path.split('/').filter(Boolean).pop(); }
  function parentPath(path) {
    if (path === '/') return '/';
    const parts = path.split('/').filter(Boolean);
    parts.pop();
    return '/' + parts.join('/');
  }
  function directChildren(path) {
    const fs = shellFs();
    if (!fs[path] || fs[path].type !== 'dir') return [];
    const prefix = path === '/' ? '/' : path + '/';
    return Object.keys(fs).filter((candidate) => {
      if (candidate === path || !candidate.startsWith(prefix)) return false;
      return !candidate.slice(prefix.length).includes('/');
    }).sort((a, b) => {
      const aDir = fs[a].type === 'dir';
      const bDir = fs[b].type === 'dir';
      if (aDir !== bDir) return aDir ? -1 : 1;
      return baseName(a).localeCompare(baseName(b));
    });
  }
  function byteLabel(bytes) {
    if (!bytes) return '—';
    if (bytes < 1024) return bytes + ' B';
    return (bytes / 1024).toFixed(1) + ' KB';
  }
  function renderDetails(path) {
    const fs = shellFs();
    const entry = fs[path];
    const box = $('file-details');
    if (!entry) {
      box.innerHTML = '<div class="details-empty-icon"><svg><use href="#i-file"/></svg></div><h3>No item selected</h3><p>Select a file or folder to view its details. File contents and source code are not displayed here.</p>';
      return;
    }
    const kind = entry.type === 'dir' ? 'Folder' : 'File';
    const bytes = entry.type === 'file' ? entrySize(entry) : 0;
    box.innerHTML = '';
    const icon = document.createElement('div');
    icon.className = 'details-empty-icon';
    icon.innerHTML = '<svg><use href="#' + (entry.type === 'dir' ? 'i-folder' : 'i-file') + '"/></svg>';
    const title = document.createElement('h3');
    title.textContent = baseName(path);
    const desc = document.createElement('p');
    desc.textContent = 'Item details only. The file contents are not opened or displayed.';
    const grid = document.createElement('div');
    grid.className = 'detail-grid';
    const rows = [['TYPE', kind], ['LOCATION', parentPath(path)], ['SIZE', entry.type === 'dir' ? 'Folder' : byteLabel(bytes)]];
    rows.forEach(([label, value]) => {
      const field = document.createElement('div'); field.className = 'detail-field';
      const l = document.createElement('span'); l.textContent = label;
      const v = document.createElement('strong'); v.textContent = value;
      field.append(l, v); grid.append(field);
    });
    box.append(icon, title, desc, grid);
  }
  function renderFiles() {
    const fs = shellFs();
    if (!fs[activePath] || fs[activePath].type !== 'dir') activePath = '/';
    const pathBox = $('file-path');
    pathBox.replaceChildren();
    const crumbs = activePath.split('/').filter(Boolean);
    const rootButton = document.createElement('button');
    rootButton.type = 'button'; rootButton.textContent = '/'; rootButton.dataset.path = '/';
    pathBox.append(rootButton);
    let walking = '';
    crumbs.forEach((crumb) => {
      walking += '/' + crumb;
      const sep = document.createElement('span'); sep.textContent = ' / '; sep.style.color = '#59645d';
      const btn = document.createElement('button'); btn.type = 'button'; btn.dataset.path = walking; btn.textContent = crumb;
      pathBox.append(sep, btn);
    });
    const list = $('file-list');
    list.replaceChildren();
    const items = directChildren(activePath);
    if (chosenFolderFs) {
      const totalFiles = Object.values(chosenFolderFs).filter((entry) => entry.type === 'file').length;
      $('file-count').textContent = totalFiles + (totalFiles === 1 ? ' FILE INDEXED' : ' FILES INDEXED');
    } else {
      $('file-count').textContent = items.length + (items.length === 1 ? ' ITEM' : ' ITEMS');
    }
    if (!items.length) {
      const empty = document.createElement('div'); empty.className = 'file-empty'; empty.textContent = 'This folder is empty.'; list.append(empty);
    }
    items.forEach((path) => {
      const entry = fs[path];
      const row = document.createElement('div'); row.className = 'file-row' + (selectedPath === path ? ' selected' : ''); row.tabIndex = 0; row.setAttribute('role', 'button');
      const name = document.createElement('div'); name.className = 'file-name';
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      const use = document.createElementNS('http://www.w3.org/2000/svg', 'use'); use.setAttribute('href', entry.type === 'dir' ? '#i-folder' : '#i-file'); svg.append(use);
      const label = document.createElement('span'); label.textContent = baseName(path); name.append(svg, label);
      const type = document.createElement('span'); type.className = 'file-type'; type.textContent = entry.type === 'dir' ? 'Folder' : 'File';
      const size = document.createElement('span'); size.className = 'file-size'; size.textContent = entry.type === 'dir' ? '—' : byteLabel(entrySize(entry));
      row.append(name, type, size);
      const select = () => { selectedPath = path; renderFiles(); renderDetails(path); };
      row.addEventListener('click', select);
      row.addEventListener('dblclick', () => { if (entry.type === 'dir') { activePath = path; selectedPath = null; renderFiles(); renderDetails(null); } });
      row.addEventListener('keydown', (event) => { if (event.key === 'Enter') { if (entry.type === 'dir') { activePath = path; selectedPath = null; renderFiles(); renderDetails(null); } else select(); } });
      list.append(row);
    });
    if (selectedPath && fs[selectedPath] && parentPath(selectedPath) === activePath) renderDetails(selectedPath);
    else if (!selectedPath || !fs[selectedPath]) renderDetails(null);
  }
  $('file-path').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-path]');
    if (!button) return;
    activePath = button.dataset.path; selectedPath = null; renderFiles(); renderDetails(null);
  });
  $('file-up').addEventListener('click', () => { activePath = parentPath(activePath); selectedPath = null; renderFiles(); renderDetails(null); });
  $('file-refresh').addEventListener('click', renderFiles);
  $('open-folder').addEventListener('click', () => $('folder-input').click());
  $('folder-input').addEventListener('change', (event) => {
    if (event.target.files && event.target.files.length) {
      loadChosenFolder(event.target.files);
    }
  });
  $('demo-files').addEventListener('click', () => {
    chosenFolderFs = null; activePath = '/'; selectedPath = null; $('folder-input').value = ''; renderFiles(); renderDetails(null);
  });
  window.addEventListener('shellfschange', () => { if ($('page-files').classList.contains('active')) renderFiles(); });
  renderFiles();

  // System card host information.
  const ua = navigator.userAgent;
  const browser = /Firefox\//.test(ua) ? 'Mozilla Firefox' : /Edg\//.test(ua) ? 'Microsoft Edge' : /Chrome\//.test(ua) ? 'Google Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Web browser';
  $('browser-name').textContent = browser;
  $('browser-platform').textContent = navigator.platform || 'Platform information unavailable';
  window.addEventListener('vmstatechange', (event) => {
    const running = !!event.detail.running;
    $('system-vm-status').textContent = running ? 'RUNNING' : 'OFFLINE';
  });

  // Preferences.
  $('terminal-size').addEventListener('change', (event) => {
    $('term').style.fontSize = event.target.value + 'px';
  });
  $('reduce-motion').addEventListener('change', (event) => {
    document.body.classList.toggle('reduce-motion', event.target.checked);
  });
  $('compact-sidebar').addEventListener('change', (event) => {
    document.body.classList.toggle('compact-sidebar', event.target.checked);
  });
})();
