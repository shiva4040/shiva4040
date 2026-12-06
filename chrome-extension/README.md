<div align="center">

# GitHub Plasma 3D Skin & Theme Studio

**A lightweight Manifest V3 browser extension that transforms every GitHub page—Dashboard, Overview, Repositories, Packages, Notifications, and code views—with live 3D graphics, snowfall physics, and 10 curated themes.**

[![Latest Release](https://img.shields.io/badge/Release-v2.5.3-2563eb?style=for-the-badge)](https://github.com/shiva4040/github-plasma-3d-skin/releases/tag/v2.5.3)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-111111?style=for-the-badge)](./manifest.json)
[![Browsers](https://img.shields.io/badge/Works%20On-Chrome%20%7C%20Edge%20%7C%20Brave-facc15?style=for-the-badge&labelColor=111111)](https://github.com/shiva4040/github-plasma-3d-skin/releases/latest)
[![Zero Permissions](https://img.shields.io/badge/Permissions-None%20Required-16a34a?style=for-the-badge)](./manifest.json)

[Download v2.5.3 (.zip)](https://github.com/shiva4040/github-plasma-3d-skin/releases/latest/download/github-plasma-3d-skin-v2.5.3.zip) ·
[Installation Guide](#-installation) ·
[Theme Catalog](#-theme-catalog) ·
[Theme Studio](#-theme-studio-ed-25) ·
[Screenshots](#-screenshots) ·
[Development](#-for-developers)

</div>

---

## Overview

**GitHub Plasma 3D Skin & Theme Studio** ships **Plasma 3D (Yours)** as the default experience while adding a compact **Themes** trigger in GitHub's top bar and an unobtrusive bottom-right **Theme Studio** dock (`Themes` · `Snow` · `3D`). All rendering, theme tokens, and preference storage run locally inside the browser with **zero telemetry** and **no extra extension permissions**.

### Key Highlights
- **Full GitHub Coverage:** Styles Home Dashboard, Profile Overview, Repositories (2-column Bento grid), Projects, Packages, Stars, Notification Center (`/notifications`), and deep repository views (file tree, code viewer, commits, issues, PRs, and settings).
- **Live 3D & Snowfall Engine:** Rotating 3D wireframe hypercube, multi-color plasma waves, interactive mouse parallax, and 3-layer *WinterIsComing* box-top snow accumulation + twinkling edge lights.
- **Automatic Light / Dark Mode Sync:** Dynamically synchronizes `html[data-color-mode]` and GitHub Primer portals so dropdowns, dialogs, notifications, and split buttons remain crisp across every theme.
- **1-Click Stock Revert:** Switch to **GitHub Stock** anytime to restore GitHub's native styling without disabling the extension.

---

## Screenshots

### Retro Pop Zine — Repositories Bento Grid
![Retro Pop Zine Repositories](./docs/preview-retro-pop-repos.png)

### Retro Pop Zine — Popular Cards & Contribution Heatmap
![Retro Pop Zine Contribution Heatmap](./docs/preview-retro-pop-overview.png)

---

## Installation

Works on **Google Chrome**, **Microsoft Edge**, **Brave**, **Arc**, and other Chromium-based browsers.

### Option A: Quick Install via Release ZIP (Recommended)

1. **Download the package:** Grab [`github-plasma-3d-skin-v2.5.3.zip`](https://github.com/shiva4040/github-plasma-3d-skin/releases/latest/download/github-plasma-3d-skin-v2.5.3.zip) from the [Latest Release](https://github.com/shiva4040/github-plasma-3d-skin/releases/latest).
2. **Extract the archive:** Unzip the downloaded file to a permanent folder on your computer (for example, `Documents\github-plasma-3d-skin`).
   > **Note:** Do not delete this folder after loading—Chrome reads the extension directly from it.
3. **Open the Extensions manager:**
   - **Chrome:** `chrome://extensions`
   - **Edge:** `edge://extensions`
   - **Brave:** `brave://extensions`
4. **Enable Developer mode:** Toggle **Developer mode** ON (top-right in Chrome/Brave, bottom-left in Edge).
5. **Load the extension:** Click **Load unpacked** and select the extracted folder containing `manifest.json`.
6. **Verify on GitHub:** Open or refresh any `https://github.com` tab. Your **Plasma 3D** theme loads immediately, and **`Themes`** appears in the top header bar.

### Option B: Install from Source (Git)

```bash
git clone https://github.com/shiva4040/github-plasma-3d-skin.git
```

Then open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select the cloned `github-plasma-3d-skin` directory.

### Updating to a Newer Version

1. Download and unzip the newest release over your existing folder (or run `git pull` if cloned).
2. Open `chrome://extensions`, click the **Reload** icon on **GitHub Plasma 3D Skin & Theme Center**, and refresh your open GitHub tabs.

---

## Theme Catalog

Open **Themes** in the top bar (or **`Themes`** in the bottom-right dock) to switch presets instantly:

| # | Theme | Mode | Visual Aesthetic | Default FX |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Plasma 3D (Yours)** | Dark | Neon cyan/magenta glass cards, glowing borders, animated SVG banners | 3D + Snow + Tilt |
| 2 | **Arctic Frosted** | Dark | Translucent frosted ice panels with soft cyan highlights | Snow + Tilt |
| 3 | **Retro Pop Zine** | Light | Warm archival cream (`#f7f2e7`), canary/coral/cobalt accents, crisp ink borders | Static Zine |
| 4 | **Retro Amber Arcade** | Dark | Classic amber (`#ffb000`) & phosphor green pixel-bevel terminal cards | Crisp Retro |
| 5 | **Retro CRT Matrix** | Dark | Phosphor green-on-black scanline terminal with `0px` sharp corners | Monospace CRT |
| 6 | **Editorial Ivory** | Light | Ivory paper (`#f6f3eb`), white specimen cards, ink borders & serif headings | Static Editorial |
| 7 | **Obsidian Linear** | Dark | Midnight obsidian glass (`#08090e`), hairline borders, minimal banner badge | 3D + Snow |
| 8 | **Linear Carbon** | Dark | Minimalist obsidian dark UI with clean `1px` hairlines and zero pulse | Minimal Dark |
| 9 | **Solar Flare HUD** | Dark | Molten amber & crimson cybernetic panels | 3D + Tilt |
| 10 | **GitHub Stock** | Auto | Restores your original GitHub appearance in one click | Native GitHub |

---

## Theme Studio (`ED. 2.5`)

The compact control panel (`#shiva-theme-panel`) and low-profile corner dock (`#shiva-plasma-bar`) give you three focused tabs:

- **`01 · Presets`:** Instant switching across all 10 theme presets.
- **`02 · Custom`:** Live color pickers (**Canvas**, **Surface**, **Primary**, **Secondary**), **Typeface** selector (`Space Grotesk`, `Clean Sans`, `Editorial Serif`, `JetBrains Mono`), and **Corner Radius** (`2px`, `12px`, `18px`).
- **`03 · FX & Snow`:** Independent toggles for **3D Wireframe Canvas**, **Card Hover Tilt**, **Winter Snowfall**, **Box Snow Piles**, **Box Edge Lights**, real-time **Density / Wind / Speed** sliders, and **Clear Accumulated Snow**.

---

## For Developers

### Project Structure

```text
github-plasma-3d-skin/
├── manifest.json                 # Manifest V3 config (matches https://github.com/*)
├── skin.css                      # Base tokens, 10 theme archetypes, Portal/Overlay fixes & Theme Studio UI
├── skin.js                       # Color-mode sync, SVG banner injector, 3D/Snow canvas engines & Studio DOM
├── docs/
│   ├── preview-retro-pop-repos.png
│   └── preview-retro-pop-overview.png
└── README.md
```

### Architecture Notes
- **Permissions:** Uses no host permissions beyond declarative `content_scripts` matched to `https://github.com/*` (`run_at: document_idle`).
- **State Persistence:** All active presets, custom colors, typography, and physics settings are stored in `window.localStorage` under `sp22_*` keys.
- **Navigation Resilience:** Hooks `turbo:load`, `pjax:end`, `popstate`, and a `MutationObserver` on `document.body` so themes, banners, and color modes survive GitHub SPA navigation.
- **Quick Syntax Verification:**

```bash
node --check skin.js
```

---

## Troubleshooting

- **Extension not appearing after reload:** Ensure you selected the folder directly containing `manifest.json` (not an outer parent wrapper folder), then hard-refresh GitHub (`Ctrl + F5` / `Cmd + Shift + R`).
- **Menus or notifications look off after updating:** Click **Reload** on the extension card in `chrome://extensions` so updated `skin.css` and `skin.js` inject cleanly.

---

<div align="center">

Built for GitHub by [**@shiva4040**](https://github.com/shiva4040) · [Releases](https://github.com/shiva4040/github-plasma-3d-skin/releases)

</div>
