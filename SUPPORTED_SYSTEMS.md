# Supported Systems & Emulators · Sistemas e Emuladores Suportados

IntoTheBox detects consoles by folder name inside your ROM root directory (default `/storage/emulated/0/ROMs`) or via per-system custom SAF folders configured under **Manage > Emulators**.

| System / Console | Folder Name | Aliases | Supported Extensions | Built-in Emulator Profiles |
| :--- | :--- | :--- | :--- | :--- |
| **Nintendo Switch** | `switch` | `nsw`, `nintendo_switch`, `nintendoswitch` | `.nsp`, `.xci`, `.nca`, `.nro`, `.nso`, `.nsz`, `.xcz` | Eden, Citron, Sudachi, Yuzu / EA, Suyu, Uzuy / Nyushu, Skyline / Strato |
| **Nintendo Wii U** | `wiiu` | `wii_u` | `.wua`, `.wux`, `.wud`, `.rpx`, `.wuhb` | Cemu |
| **PlayStation 2** | `ps2` | `playstation2`, `playstation_2` | `.iso`, `.chd`, `.cso`, `.bin`, `.gz`, `.isz` | NetherSX2 / AetherSX2, Play! |
| **GameCube** | `gc` | `gamecube`, `ngc` | `.iso`, `.rvz`, `.gcz`, `.ciso`, `.wia`, `.dol`, `.elf`, `.m3u` | Dolphin, Dolphin MMJR / MMJR2, RetroArch (`dolphin`) |
| **Nintendo Wii** | `wii` | `wii` | `.iso`, `.wbfs`, `.rvz`, `.gcz`, `.wia`, `.ciso`, `.wad`, `.dol` | Dolphin, Dolphin MMJR / MMJR2, RetroArch (`dolphin`) |
| **Nintendo 3DS** | `3ds` | `n3ds`, `nintendo_3ds` | `.3ds`, `.cci`, `.cxi`, `.cia`, `.app`, `.3dsx` | Azahar / Lime3DS, Citra MMJ / Mandarine, Citra, RetroArch (`citra`) |
| **PS Vita** | `psvita` | `vita` | `.vpk`, `.zip` | Vita3K |
| **PlayStation Portable** | `psp` | `psp` | `.iso`, `.cso`, `.pbp`, `.chd`, `.elf` | PPSSPP / PPSSPP Gold, Lemuroid, RetroArch (`ppsspp`) |
| **PlayStation 1** | `psx` | `ps1`, `psone`, `playstation` | `.chd`, `.cue`, `.pbp`, `.m3u`, `.iso`, `.img`, `.ccd`, `.bin` | DuckStation, ePSXe, Lemuroid, RetroArch (`swanstation`, `pcsx_rearmed`) |
| **Nintendo DS** | `nds` | `ds`, `nintendods` | `.nds`, `.dsi`, `.ids`, `.zip`, `.7z` | melonDS, DraStic, Lemuroid, RetroArch (`melondsds`) |
| **Nintendo 64** | `n64` | `nintendo64` | `.z64`, `.n64`, `.v64`, `.ndd`, `.zip`, `.7z` | M64Plus FZ / Pro, Lemuroid, RetroArch (`mupen64plus_next_gles3`) |
| **Dreamcast** | `dreamcast` | `dc` | `.chd`, `.cdi`, `.gdi`, `.cue`, `.m3u`, `.zip` | Redream, Flycast, RetroArch (`flycast`) |
| **Sega Saturn** | `saturn` | `segasaturn` | `.chd`, `.cue`, `.ccd`, `.mds`, `.m3u`, `.iso`, `.zip` | Yaba Sanshiro 2, Saturn.emu, RetroArch (`yabause`) |
| **Super Nintendo (SNES)** | `snes` | `sfc`, `supernintendo` | `.sfc`, `.smc`, `.fig`, `.swc`, `.bs`, `.zip`, `.7z` | Snes9x EX+, Lemuroid, RetroArch (`snes9x`) |
| **Mega Drive / Genesis** | `megadrive` | `genesis`, `md`, `megacd`, `segacd` | `.md`, `.gen`, `.smd`, `.bin`, `.68k`, `.chd`, `.cue`, `.zip`, `.7z` | MD.emu, Lemuroid, RetroArch (`genesis_plus_gx`) |
| **Master System** | `mastersystem` | `sms` | `.sms`, `.sg`, `.zip`, `.7z` | MD.emu, Lemuroid, RetroArch (`genesis_plus_gx`) |
| **Game Gear** | `gamegear` | `gg` | `.gg`, `.zip`, `.7z` | MD.emu, Lemuroid, RetroArch (`genesis_plus_gx`) |
| **PC Engine / TurboGrafx** | `pcengine` | `tg16`, `pce` | `.pce`, `.sgx`, `.chd`, `.cue`, `.zip`, `.7z` | PCE.emu, Lemuroid, RetroArch (`mednafen_pce_fast`) |
| **Arcade / FBA / MAME** | `arcade` | `fbneo`, `fba`, `mame`, `neogeo` | `.zip`, `.7z`, `.chd` | MAME4droid, Lemuroid, RetroArch (`fbneo`, `mame2003_plus`) |
| **Atari 2600** | `atari2600` | `2600` | `.a26`, `.bin`, `.zip`, `.7z` | 2600.emu, Lemuroid, RetroArch (`stella`) |
| **Nintendo (NES)** | `nes` | `famicom`, `fc` | `.nes`, `.unf`, `.unif`, `.fds`, `.zip`, `.7z` | NES.emu, Lemuroid, RetroArch (`fceumm`) |
| **Game Boy Advance** | `gba` | `gba` | `.gba`, `.agb`, `.bin`, `.zip`, `.7z` | Pizza Boy A / Pro, GBA.emu, My Boy!, Lemuroid, RetroArch (`mgba`, `vbam`, `gpsp`) |
| **Game Boy Color** | `gbc` | `gbc` | `.gbc`, `.cgb`, `.zip`, `.7z` | Pizza Boy C / Pro, GBC.emu, My OldBoy!, Lemuroid, RetroArch (`gambatte`) |
| **Game Boy** | `gb` | `gameboy` | `.gb`, `.sgb`, `.zip`, `.7z` | Pizza Boy C / Pro, GBC.emu, My OldBoy!, Lemuroid, RetroArch (`gambatte`) |
| **Android Games & Ports** | `android` *(virtual)* | — | Installed Android Packages | Direct native launch via Android Launcher Intent (auto-detected + manual app picker) |

## Multi-disc & Custom Emulators

- **Disc Descriptor Priority**: When `.cue`, `.m3u`, `.gdi`, `.ccd`, or `.chd` exists alongside `.bin` / `.raw` / `.img` tracks in PS1, Saturn, Dreamcast, Mega Drive/CD, or PC Engine folders, IntoTheBox automatically hides redundant track files.
- **Custom Emulator APKs**: Under **Manage > Emulators > Adicionar APK**, you can register any installed Android emulator fork or custom launcher package and assign it as system default or per-game override.
