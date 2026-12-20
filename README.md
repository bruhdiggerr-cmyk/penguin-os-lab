# Penguin OS Lab

A multi-file browser workspace based on the supplied Bash-style terminal page.

## Features

- **Terminal** — the original lightweight shell simulator, kept separate from the real VM.
- **Boot ISO** — choose a local `.iso` file and boot it in the browser with [v86](https://github.com/copy/v86).
- **Files** — choose a local folder to browse folder/file names and sizes, or switch back to the shell demo workspace. This view intentionally does not show file contents or source code.
- **System** — session and browser information.
- **Settings** — terminal text size, reduced motion, and compact sidebar.
- Transparent Tux artwork in `assets/`, used for the sidebar and favicon.

## GitHub Pages

1. Extract the ZIP.
2. Create or open a GitHub repository.
3. Upload the **contents** of this folder (`index.html`, `css/`, `js/`, `assets/`, and `README.md`) to the repository root.
4. In the repository, open **Settings → Pages**.
5. Choose **Deploy from a branch**, select your main branch and `/ (root)`, then save.
6. Open the Pages URL after the deployment completes.

No build step is required. You can also preview locally with a static server (for example, `python -m http.server 8000`) and open `http://localhost:8000`.

## ISO support notes

The ISO picker reads the selected file locally in your browser tab; the ISO is not uploaded to a server. The v86 JavaScript engine, WebAssembly file, and BIOS files are fetched from jsDelivr when you start the VM, so an internet connection is required for the first boot. If you prefer, you can download the official v86 release files and change the `V86_BASE` and `V86_SCRIPT` constants in `js/emulator.js` to point at local copies.

**Compatibility is limited:** v86 emulates a 32-bit x86 PC and does not implement 64-bit guest CPU extensions. Many current 64-bit Linux ISO images will not boot. Some 32-bit images may also need hardware features that are not emulated. Large ISO files can use substantial browser memory and may run slowly or fail on lower-memory devices. Start with a small, older 32-bit x86 ISO.

The terminal demo and the virtual machine are separate environments. The Files page shows only the small in-memory filesystem used by the shell simulator; it does not browse the guest OS filesystem in the VM.

## Credits and licensing

- v86 is an open-source x86 emulator by the [copy/v86 project](https://github.com/copy/v86) (Simplified BSD license). Its engine and BIOS files are loaded from the project CDN at runtime.
- The original terminal simulation was adapted from the HTML file supplied with this project.
- Penguin artwork is included in `assets/tux.png` and `assets/favicon.ico`.
