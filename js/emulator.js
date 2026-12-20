(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const V86_BASE = 'https://cdn.jsdelivr.net/gh/copy/v86@master/';
  const V86_SCRIPT = V86_BASE + 'build/libv86.js';
  let emulator = null;
  let selectedIso = null;
  let libraryPromise = null;
  let paused = false;

  function setStatus(message, kind = '') {
    const node = $('boot-message');
    node.textContent = message;
    node.className = 'status-message' + (kind ? ' ' + kind : '');
  }
  function setVmState(label, running) {
    $('vm-state-label').textContent = label;
    $('vm-state-pill').classList.toggle('running', !!running);
    $('pause-vm').disabled = !emulator;
    $('restart-vm').disabled = !emulator;
    $('stop-vm').disabled = !emulator;
    $('system-vm-status').textContent = running ? 'RUNNING' : (emulator ? 'PAUSED' : 'OFFLINE');
    window.dispatchEvent(new CustomEvent('vmstatechange', { detail: { running: !!running } }));
  }
  function fmtSize(bytes) {
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }
  function showSelectedFile(file) {
    selectedIso = file || null;
    $('selected-file').hidden = !file;
    $('drop-zone').hidden = !!file;
    $('start-vm').disabled = !file || !!emulator;
    if (file) {
      $('iso-name').textContent = file.name;
      $('iso-size').textContent = fmtSize(file.size);
      setStatus('Ready. The ISO will be read locally in this browser tab.', 'good');
    } else {
      setStatus('No ISO selected. Your file stays on your device and is read locally by the browser.');
    }
  }
  function chooseFile(file) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.iso')) {
      setStatus('Choose a file with the .iso extension.', 'error');
      return;
    }
    showSelectedFile(file);
  }
  $('choose-iso').addEventListener('click', (event) => { event.stopPropagation(); $('iso-input').click(); });
  $('drop-zone').addEventListener('click', () => $('iso-input').click());
  $('drop-zone').addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); $('iso-input').click(); } });
  $('iso-input').addEventListener('change', (event) => chooseFile(event.target.files[0]));
  $('remove-iso').addEventListener('click', () => { $('iso-input').value = ''; showSelectedFile(null); });
  ['dragenter', 'dragover'].forEach((name) => $('drop-zone').addEventListener(name, (event) => { event.preventDefault(); $('drop-zone').classList.add('drag-over'); }));
  ['dragleave', 'drop'].forEach((name) => $('drop-zone').addEventListener(name, (event) => { event.preventDefault(); $('drop-zone').classList.remove('drag-over'); }));
  $('drop-zone').addEventListener('drop', (event) => chooseFile(event.dataTransfer.files[0]));

  function loadScript() {
    if (window.V86 || window.V86Starter) return Promise.resolve();
    if (libraryPromise) return libraryPromise;
    libraryPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = V86_SCRIPT;
      script.async = true;
      script.onload = () => (window.V86 || window.V86Starter) ? resolve() : reject(new Error('The v86 script loaded, but its constructor was not found.'));
      script.onerror = () => reject(new Error('Could not load the v86 engine from jsDelivr. Check your internet connection and try again.'));
      document.head.append(script);
    });
    return libraryPromise;
  }
  function readIso(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onprogress = (event) => {
        if (event.lengthComputable) {
          $('boot-progress').hidden = false;
          $('progress-fill').style.width = Math.round(event.loaded / event.total * 100) + '%';
          $('progress-label').textContent = 'Reading image · ' + Math.round(event.loaded / event.total * 100) + '%';
        }
      };
      reader.onerror = () => reject(new Error('The browser could not read this ISO file.'));
      reader.onload = () => resolve(reader.result);
      reader.readAsArrayBuffer(file);
    });
  }
  function clearVmScreen() {
    const screen = $('vm-screen');
    screen.classList.remove('active');
    screen.replaceChildren();
    const textScreen = document.createElement('div');
    textScreen.className = 'vm-text-screen';
    const canvas = document.createElement('canvas');
    canvas.style.display = 'none';
    screen.append(textScreen, canvas);
    $('vm-placeholder').hidden = false;
  }
  async function stopMachine() {
    if (emulator) {
      const old = emulator;
      emulator = null;
      try { await old.stop(); } catch (_) { /* already stopped */ }
      try { await old.destroy(); } catch (_) { /* release best-effort */ }
    }
    paused = false;
    $('pause-vm').textContent = 'Pause';
    $('start-vm').disabled = !selectedIso;
    $('emulator-detail').textContent = 'NO VIRTUAL MACHINE RUNNING';
    clearVmScreen();
    setVmState('VM OFFLINE', false);
  }
  $('start-vm').addEventListener('click', async () => {
    if (!selectedIso || emulator) return;
    $('start-vm').disabled = true;
    $('boot-progress').hidden = false;
    $('progress-fill').style.width = '0%';
    $('progress-label').textContent = 'Loading emulator engine…';
    setStatus('Loading the x86 engine and BIOS files. These are fetched from the upstream project.');
    try {
      await loadScript();
      $('progress-fill').style.width = '15%';
      $('progress-label').textContent = 'Reading ISO image…';
      const buffer = await readIso(selectedIso);
      $('progress-fill').style.width = '70%';
      $('progress-label').textContent = 'Preparing virtual machine…';
      const V86Constructor = window.V86 || window.V86Starter;
      const ram = Number($('memory-size').value) * 1024 * 1024;
      const screen = $('vm-screen');
      clearVmScreen();
      $('vm-placeholder').hidden = true;
      screen.classList.add('active');
      setStatus('Starting the virtual PC. Boot time depends on the ISO and your device.', 'good');
      $('emulator-detail').textContent = selectedIso.name.toUpperCase() + ' · ' + $('memory-size').value + ' MB RAM';
      setVmState('STARTING', true);
      emulator = new V86Constructor({
        wasm_path: V86_BASE + 'build/v86.wasm',
        memory_size: ram,
        vga_memory_size: 8 * 1024 * 1024,
        screen_container: screen,
        bios: { url: V86_BASE + 'bios/seabios.bin' },
        vga_bios: { url: V86_BASE + 'bios/vgabios.bin' },
        cdrom: { buffer },
        boot_order: 0x123,
        bootmenu: true,
        autostart: true
      });
      if (typeof emulator.add_listener === 'function') {
        emulator.add_listener('emulator-ready', () => {
          $('progress-fill').style.width = '100%';
          $('progress-label').textContent = 'Virtual machine ready';
          setStatus('The virtual machine is ready. Click the display and use your keyboard to interact.', 'good');
          setVmState('VM RUNNING', true);
          window.setTimeout(() => { $('boot-progress').hidden = true; }, 900);
        });
        emulator.add_listener('emulator-started', () => setVmState('VM RUNNING', true));
        emulator.add_listener('emulator-stopped', () => { if (emulator) setVmState('VM PAUSED', false); });
        emulator.add_listener('download-error', (event) => {
          setStatus('A required emulator file failed to download. Check your connection and retry.', 'error');
        });
      }
    } catch (error) {
      console.error(error);
      $('boot-progress').hidden = true;
      $('start-vm').disabled = false;
      clearVmScreen();
      setVmState('VM OFFLINE', false);
      setStatus(error.message || 'The virtual machine could not be started.', 'error');
    }
  });
  $('stop-vm').addEventListener('click', async () => {
    $('boot-progress').hidden = true;
    await stopMachine();
    setStatus('Virtual machine stopped. Your selected ISO is still ready to boot.', 'good');
  });
  $('restart-vm').addEventListener('click', () => {
    if (!emulator) return;
    try { emulator.restart(); paused = false; $('pause-vm').textContent = 'Pause'; setStatus('Restarting the virtual machine…'); setVmState('STARTING', true); }
    catch (error) { setStatus('Restart failed: ' + error.message, 'error'); }
  });
  $('pause-vm').addEventListener('click', async () => {
    if (!emulator) return;
    try {
      if (!paused) { await emulator.stop(); paused = true; $('pause-vm').textContent = 'Resume'; setVmState('VM PAUSED', false); setStatus('Virtual machine paused.'); }
      else { await emulator.run(); paused = false; $('pause-vm').textContent = 'Pause'; setVmState('VM RUNNING', true); setStatus('Virtual machine resumed.', 'good'); }
    } catch (error) { setStatus('Could not change VM state: ' + error.message, 'error'); }
  });
  window.addEventListener('beforeunload', () => { if (emulator) { try { emulator.stop(); } catch (_) {} } });
})();
