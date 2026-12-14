<div align="center">
  <img src="assets/intothebox-logo.png" width="96" alt="IntoTheBox Logo" />
  <h1>IntoTheBox</h1>
  <p>A landscape Android frontend for emulators and native games, built for both gamepad and touchscreen.</p>
  <p><strong>English</strong> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="https://mineminutos.github.io/IntoTheBox/">Official Website</a></p>
  <p>
    <a href="https://github.com/Mineminutos/IntoTheBox/releases/latest">
      <img src="https://img.shields.io/badge/Download-Latest%20APK-26EC46?style=for-the-badge&logo=android&logoColor=white" alt="Download Latest APK" />
    </a>
  </p>
  <p><sub>Android 8.0+ · Landscape UI · English, Português (BR) & Español · Free, no ads</sub></p>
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
      <img src="assets/preview-guide-en.png" alt="IntoTheBox Floating Quick Guide" /><br />
      <sub><strong>Quick guide</strong> — Recent games, detected emulators, live telemetry, and accent color switcher</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-artwork-crop-en.png" alt="IntoTheBox Interactive Artwork Cropper" /><br />
      <sub><strong>Manual artwork & cropper</strong> — Web search with size filters and uncropped pan & zoom framing</sub>
    </td>
  </tr>
</table>

---

## Features

IntoTheBox brings emulator ROMs and native Android games together in a landscape interface built for handhelds, phones with clip-on controllers, and tablets. On a controller, navigate via D-Pad or left analog stick, launch with `A`, open game options with `Menu / Start`, pick an emulator for the selected title with `View / Select`, favorite with `X`, search with `Y`, switch library tabs with `LB / RB`, and toggle the overlay with `Guide`. On touchscreen, the first tap focuses the tile and previews its `16:9` hero backdrop, the second tap launches it, and long-pressing opens the game menu so scrolling never triggers accidental launches.

Folder scanning covers 24 console platforms, from 8-bit and 16-bit systems (Game Boy, GBC, GBA, NES, SNES, Mega Drive, Master System, Game Gear, PC Engine, Atari 2600, Arcade) up to PS1, N64, Saturn, Dreamcast, NDS, PSP, PS2, GameCube, Wii, Wii U, 3DS, PS Vita, and Nintendo Switch. Launch profiles for common standalone emulators and RetroArch cores are built in alongside custom APK support (see [Supported Systems & Emulators](SUPPORTED_SYSTEMS.md)). Android games appear automatically via `CATEGORY_GAME` detection plus a manual app picker for sideloaded ports.

- Square `1:1` cover priority: automatic scraping queries SteamGridDB, ScreenScraper.fr, Libretro Thumbnails, Steam CDN, and Wikipedia, selecting `1024×1024` / `512×512` covers first and falling back to non-square posters only when no square cover exists.
- Uncropped manual framing: manual artwork search lets you filter by `Size: All`, `Force: 1:1 Square` / `Force: 16:9 Wide`, or `Force: 600×600+` / `Force: 16:9 HD`, import local images from your device, and pan/zoom the full image before saving `600×600` (`1:1`) covers or `1920×1080` (`16:9`) hero backgrounds.
- RetroAchievements trophies: sign in with your RetroAchievements username and Web API Key under `Manage > Accounts & Sources` to show your avatar and unlocked trophy count on Home and in the Quick Guide.
- Telemetry, first-boot setup & languages: bottom tiles show real-time FPS with a sparkline, display refresh rate (`Hz`), RAM usage, battery temperature, free space, clock, and connected controller status. First launch greets new users with a 6-step guided setup (language, player profile with built-in avatars or gallery photos, emulator selection including platforms to install later, automatic `ROMs/` subfolder creation or manual mapping later, accent color, and optional RetroAchievements/scraper login). You also get an animated boot splash with an optional startup chime, an Android home launcher toggle, per-system enable switches, recoverable hidden games (`Manage > Hidden Games`), and language selection under `Manage > Profile, Theme & Launcher` (`Auto (System)`, defaulting to English outside Portuguese and Spanish locales, `English`, `Português (BR)`, or `Español`).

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
