<div align="center">
  <img src="assets/intothebox-logo.png" width="96" alt="IntoTheBox Logo" />
  <h1>IntoTheBox</h1>
  <p>A landscape Android frontend for emulators, PC launchers, and native games, built for both gamepad and touchscreen.</p>
  <p><strong>English</strong> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="https://mineminutos.github.io/IntoTheBox/">Official Website</a></p>
  <p>
    <a href="https://github.com/Mineminutos/IntoTheBox/releases/latest">
      <img src="https://img.shields.io/badge/Download-Latest%20APK%20v1.3.0-26EC46?style=for-the-badge&logo=android&logoColor=white" alt="Download Latest APK v1.3.0" />
    </a>
  </p>
  <p><sub>Android 8.0+ · Landscape UI · English, Português (BR) & Español · 29 Platforms · Free, no ads</sub></p>
</div>

---

## Preview

<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/preview-home-en.png" alt="IntoTheBox Home Screen" /><br />
      <sub><strong>Home dashboard</strong> — Dynamic 16:9 backdrop per game, neon focus halo, and live FPS, RAM, temperature & clock tiles</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-library-en.png" alt="IntoTheBox Full Library" /><br />
      <sub><strong>Full library</strong> — Square 1:1 covers, system sidebar filter, storage ring, and 4/5/6-column grid layout</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="assets/preview-game-hub-en.png" alt="IntoTheBox Game Hub Screen" /><br />
      <sub><strong>Game Hub</strong> — Retail CD box cover, playtime & RetroAchievements progress, synopsis, age rating badge, and quick action dock</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-guide-en.png" alt="IntoTheBox Floating Quick Guide" /><br />
      <sub><strong>Quick guide</strong> — Recent games, detected emulators, live telemetry, and accent color switcher</sub>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src="assets/preview-artwork-crop-en.png" alt="IntoTheBox Interactive Artwork Cropper" width="60%" /><br />
      <sub><strong>Manual artwork & cropper</strong> — Web search with size filters and uncropped pan & zoom framing</sub>
    </td>
  </tr>
</table>

---

## Features

IntoTheBox brings console ROMs, Windows/PC launchers, and native Android games together in a landscape interface built for handhelds, phones with clip-on controllers, and tablets. On a controller, navigate via D-Pad or left analog stick, open a game's Hub or launch directly with `A`, open options with `Menu / Start`, pick an emulator for the selected title with `View / Select`, favorite with `X`, search with `Y`, switch library tabs with `LB / RB`, and toggle the overlay with `Guide`. On touchscreen, tapping a tile opens its **Game Hub** cleanly without accidental launches, or long-pressing opens quick options.

Folder scanning covers 28 console and PC platforms, from 8-bit and 16-bit systems (Game Boy, GBC, GBA, NES, SNES, Mega Drive, Master System, Game Gear, PC Engine, Atari 2600, Arcade) through PS1, N64, Saturn, Dreamcast, NDS, PSP, PS2 (`NetherSX2`, `ArmSX2`, `Play!`), GameCube, Wii, Wii U, 3DS, PS Vita, Original Xbox (`hakuX`), Xbox 360 (`Xendroid / Xendroid+`, `aX360e`, `Xenia`), PlayStation 3 (`aPS3e`, `RPCSX`), Nintendo Switch (`Eden`, `Citron`, `Sudachi`, `Yuzu`), and PC / Windows (`GameHub`, `Winlator`, `GameNative`, `MiceWine`, `Horizon Emu`). Native Android games and sideloaded ports complete the 29 platforms (see [Supported Systems & Emulators](SUPPORTED_SYSTEMS.md)).

- Console-style Game Hub: selecting a game from Library opens a dedicated screen with blurred hero art, auto-fetched synopsis and age rating badge (DEJUS / ESRB / PEGI), physical CD/disc case box cover, tracked play time, RetroAchievements progress + recent badges, local captures card, and a 2-column Game Details modal.
- Return directly to IntoTheBox on game exit: enabled under `Manage > Profile, Theme & Launcher`, compatible emulators launch straight into gameplay (`--pause-menu-exit` for PPSSPP, direct `EmulationActivity` launches for Switch, 3DS, Dolphin, NetherSX2, melonDS, and DraStic) and return cleanly to IntoTheBox in fullscreen when you exit.
- Square `1:1` cover priority & uncropped cropper: automatic scraping queries SteamGridDB, ScreenScraper.fr, Libretro Thumbnails, Steam CDN, and Wikipedia (`1024×1024` / `512×512` first), while manual framing lets you filter by aspect ratio, import local images, and pan/zoom freely before saving `600×600` covers or `1920×1080` backdrops.
- Telemetry, 6-step setup & `4:3` adaptive layout: bottom tiles measure real-time FPS with sparkline, display `Hz`, RAM, battery temperature, free storage, clock, and connected controller. First launch guides language (`Auto`, `English`, `Português (BR)`, `Español`), gamer profile, emulator selection, automatic `ROMs/` subfolder scaffolding or manual mapping, accent color, and optional RetroAchievements/scraper accounts.

---

## Quick setup

1. Download and install the latest `.apk` from [Releases](https://github.com/Mineminutos/IntoTheBox/releases/latest).
2. Follow the 6-step welcome wizard on first launch to pick your language, create a profile, choose which emulators appear in your library, create `ROMs/` folders automatically (or leave folder mapping for later), pick an accent color, and optionally connect RetroAchievements, SteamGridDB, or ScreenScraper.
3. Place your legally obtained ROMs into their matching console subfolders inside `/storage/emulated/0/ROMs` (such as `switch/`, `ps2/`, `gc/`, `psp/`, `gba/`).
4. Adjust folders, enabled systems, accounts, or run the setup wizard again anytime under `Manage`.

---

## Requirements

Android 8.0 (API 26) or newer with 2 GB RAM in landscape orientation, controlled via gamepad or touchscreen. For larger libraries and heavier console emulators, Android 10+ with 4 GB+ RAM is recommended.

---

## Acknowledgements & legal notice

Achievement data and avatars come from the official [RetroAchievements](https://retroachievements.org/) Web API using your personal key. Covers and `16:9` hero art come from [SteamGridDB](https://www.steamgriddb.com/) and [ScreenScraper.fr](https://www.screenscraper.fr/) via your credentials, plus public sources [Libretro Thumbnails](https://thumbnails.libretro.com/), Steam Store CDN, and [Wikipedia](https://www.wikipedia.org/). Built with Jetpack Compose, Material Icons, Room, and Coil.

IntoTheBox is an independent frontend and ships with no ROMs, BIOS files, copyrighted game assets, or bundled emulators. See [Supported Systems](SUPPORTED_SYSTEMS.md) and [Privacy Policy](PRIVACY_POLICY.md) for details.

---

## Source code & AI disclosure

This repository hosts official `.apk` releases and documentation only. The source code remains closed for now while the app is tested across devices and stabilized; the code is planned to open publicly once IntoTheBox reaches a well-tested, mature version (expected around `v2.0`). Please avoid opening issues solely requesting source code until then.

This project uses AI and was built with the assistance of Google Antigravity.
