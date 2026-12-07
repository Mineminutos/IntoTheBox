# Privacy Policy · Política de Privacidade

**Last updated:** December 6, 2026

## English

IntoTheBox is a local-first Android gaming launcher and frontend with **no advertisements, no analytics SDKs, and no tracking**.

1. **Data Stored Locally on Your Device**
   - Your scanned game metadata, custom titles, favorites, hidden game IDs, cropped `1:1` covers / `16:9` hero wallpapers, emulator preferences, and any optional personal credentials you enter (**SteamGridDB API key**, **ScreenScraper.fr username/password**, **RetroAchievements username/Web API key**) are stored strictly on your device inside private app storage (`SharedPreferences`, local Room database, and app-internal `files/`).
   - None of your personal files or credentials are sent to IntoTheBox servers (there are none).

2. **Network Requests**
   - Network access is used only when artwork scraping, manual artwork search, or RetroAchievements sync runs:
     - Direct HTTPS requests to **SteamGridDB**, **ScreenScraper.fr**, **Libretro Thumbnails**, **Steam Store API/CDN**, **Wikipedia REST API**, or **RetroAchievements Web API** based on the sources and keys you enable.

3. **Android Permissions Used**
   - **Storage (`MANAGE_EXTERNAL_STORAGE` / SAF / `READ_MEDIA_IMAGES`)**: Used strictly to scan your selected ROM folders, read/write console folder structures, and import user-picked covers, wallpapers, or avatars.
   - **Installed Packages (`QUERY_ALL_PACKAGES`)**: Used strictly to detect installed emulators, launch your selected game with its matching emulator, and list installed Android games/ports when enabled.

---

## Português (BR)

O **IntoTheBox** funciona localmente no aparelho, **sem anúncios, sem telemetria e sem rastreamento**.

1. **Dados salvos apenas no seu aparelho**
   - Metadados dos jogos, favoritos, jogos ocultos, capas `1:1` e fundos `16:9`, preferências de emuladores e eventuais chaves/logins inseridos por você (**SteamGridDB**, **ScreenScraper.fr** e **RetroAchievements**) ficam salvos somente no armazenamento privado local do aplicativo.
2. **Conexões de rede**
   - A internet é usada apenas nas consultas de capas e troféus diretamente com os provedores que você deixar ativados (**SteamGridDB**, **ScreenScraper.fr**, **Libretro**, **Steam CDN**, **Wikipedia** e **RetroAchievements**).
3. **Permissões do Android**
   - **Armazenamento / SAF / Imagens**: usado apenas para ler suas pastas de ROMs e importar imagens locais escolhidas por você.
   - **Lista de aplicativos instalados**: usado apenas para identificar emuladores instalados, abrir o emulador correto para cada ROM e listar seus jogos Android.
