<div align="center">
  <img src="assets/intothebox-logo.png" width="96" alt="IntoTheBox Logo" />
  <h1>IntoTheBox</h1>
  <p>A console-grade Android gaming frontend for emulators and native games, built for both gamepad and touch.</p>
  <p><strong>English</strong> · <a href="README.pt-BR.md">Português (BR)</a></p>
  <p>
    <a href="https://github.com/Mineminutos/IntoTheBox/releases/latest">
      <img src="https://img.shields.io/badge/Download-Latest%20APK-26EC46?style=for-the-badge&logo=android&logoColor=white" alt="Download Latest APK" />
    </a>
  </p>
  <p><sub>Android 8.0+ · Landscape Console UI · Bilingual UI (EN / PT-BR) · Free with no ads</sub></p>
</div>

---

## Preview

<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/preview-home-en.png" alt="IntoTheBox Home Screen" /><br />
      <sub><strong>Home Dashboard</strong> — Dynamic 16:9 hero backdrop, luminous neon focus glow, live FPS/RAM/Temp & clock widgets</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-library-en.png" alt="IntoTheBox Full Library" /><br />
      <sub><strong>Full Library</strong> — Pure 1:1 covers, system sidebar filter, storage chart, and 4/5/6-column layout</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="assets/preview-guide-en.png" alt="IntoTheBox Floating Quick Guide" /><br />
      <sub><strong>Quick Guide</strong> — Fast access to recent games, installed emulators, live telemetry, and accent colors</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-artwork-crop-en.png" alt="IntoTheBox Interactive Artwork Cropper" /><br />
      <sub><strong>Manual Artwork & Cropper</strong> — Web artwork picker with size filters and uncropped pan & zoom framing</sub>
    </td>
  </tr>
</table>

---

## Features

- **Animated Boot Splash & Bilingual Interface (EN / PT-BR)**
  - Features a console-style animated **IntoTheBox** boot splash, startup chime, and matching Android 12+ icon launch screen.
  - Automatically follows your device language (defaulting to **English** on non-Portuguese systems), with a manual selector (`Auto (System)`, `English`, `Português (BR)`) under **Manage > Profile, Theme & Launcher**.

- **Dual Gamepad & Touch Navigation**
  - **Controller**: Navigate cleanly with D-Pad or left analog stick, launch immediately with **A**, press **Menu / Start** on any game for options, **View / Select** to switch emulators, **X** to favorite, **Y** to search, **LB / RB** to cycle tabs, and **Guide** to open the quick overlay.
  - **Touchscreen**: First tap selects and previews the `16:9` hero artwork; second tap launches the game; long-press opens the game options menu.
- **Neon Focus Glow UI & Dynamic 16:9 Hero Wallpapers**
  - Clean floating top HUD, animated neon focus halo with customizable accent colors, subtle UI navigation sounds, full-bleed `16:9` hero crossfades, and an optional **Android Home Launcher mode**.
- **24 Console Systems + Native Android Games & Ports**
  - Supports dedicated folder scanning from 8-bit handhelds (Game Boy, GBC, GBA, NES, SNES, Mega Drive, Arcade, PS1, N64, Dreamcast, Saturn, NDS) up through PS2, GameCube, Wii, Wii U, 3DS, PS Vita, and Nintendo Switch.
  - Automatically detects installed Android games (`CATEGORY_GAME`) alongside a manual picker for sideloaded ports and apps.
  - Built-in launch profiles for dozens of standalone emulators and RetroArch cores, plus **per-game emulator overrides** and **custom APK emulator profiles**. See [Supported Systems & Emulators](SUPPORTED_SYSTEMS.md).
- **Smart 1:1 Artwork Scraping & Interactive Cropper**
  - Automatically prioritizes genuine `1:1` (`1024×1024` / `512×512`) square covers first across **SteamGridDB**, **ScreenScraper.fr**, **Libretro Thumbnails**, **Steam CDN**, and **Wikipedia**, falling back to non-square posters only when no square artwork exists.
  - Includes a built-in manual artwork picker with source transparency, size filters (`Size: All`, `Force: 1:1 Square` / `Force: 16:9 Wide`, `Force: 600×600+` / `Force: 16:9 HD`), local image import from device storage, and an uncropped interactive pan & zoom preview saving crisp `600×600` (`1:1`) covers and `1920×1080` (`16:9`) hero backgrounds.
- **RetroAchievements Integration**
  - Connect your RetroAchievements account with your Web API key under **Manage > Accounts & Sources** to sync unlocked trophies and display your avatar in the top HUD and Quick Guide.
- **Live Telemetry Widgets & Floating Quick Guide**
  - Bottom home widgets show real-time **FPS** with a sparkline graph, display refresh rate (`Hz`), RAM usage, battery temperature, free storage, clock, and connected controller status.
- **Clean Library Management**
  - Switch between `4`, `5`, and `6` grid columns, sort A–Z / Recent / Most Played, filter by Favorites or Missing Art, search globally by title or system, uncheck Android games, or hide emulator ROMs and restore them anytime in **Manage > Hidden Games**.

---

## Quick Setup

1. Download and install the latest `.apk` from [Releases](https://github.com/Mineminutos/IntoTheBox/releases/latest).
2. Open **Manage > Folders & ROMs**:
   - Grant **All Files Access** (or pick a folder using the Android **SAF / SD Folder** picker).
   - Tap **Create console folders** to generate standard folders inside `/storage/emulated/0/ROMs` (such as `switch/`, `ps2/`, `gc/`, `psp/`, `gba/`), or point IntoTheBox to your existing ROM folders.
3. Place your legally backed-up ROMs into their matching console folders and tap **Scan library now**.
4. *(Optional)* Open **Manage > Accounts & Sources** to connect your **SteamGridDB** API key, **ScreenScraper.fr** credentials, and **RetroAchievements** Web API key.

---

## Performance and Compatibility

- **Minimum Specifications**: Android 8.0 (API 26) or newer · 2 GB RAM · Landscape touchscreen or gamepad
- **Recommended Specifications**: Android 10 or newer · 4 GB+ RAM · Snapdragon / Dimensity SoC for higher-end console emulation

---

## Acknowledgements & Legal Notice

- **[RetroAchievements](https://retroachievements.org/)** — Achievement progress and user trophy sync via the official RetroAchievements Web API using your personal API key.
- **[SteamGridDB](https://www.steamgriddb.com/)** & **[ScreenScraper.fr](https://www.screenscraper.fr/)** — Game covers and `16:9` hero backdrops queried using your own API key / account credentials.
- **[Libretro Thumbnails](https://thumbnails.libretro.com/)**, **Steam Store CDN**, and **[Wikipedia](https://www.wikipedia.org/)** — Public artwork sources selectable in Settings.
- Built with **Jetpack Compose**, **Material Icons**, **Room**, and **Coil**.

IntoTheBox is an independent frontend and launcher. **No ROMs, BIOS files, copyrighted game assets, or emulator binaries are included.** Users must provide their own legally obtained games and install their preferred emulators separately.

See also: [Supported Systems](SUPPORTED_SYSTEMS.md) · [Privacy Policy](PRIVACY_POLICY.md)

---

## Source Code Status & AI Disclosure

- **Closed-Source (Release-Only)**: This repository currently hosts official `.apk` releases and documentation only. The source code remains closed for now while features are refined and broadly tested, and **will open publicly once the project reaches a mature, thoroughly tested milestone (expected around v2.0)**. Please avoid opening issues asking for the source code until then.
- **AI & Google Antigravity Disclosure**: This project uses AI and was built with the assistance of **Google Antigravity**.
