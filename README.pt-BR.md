<div align="center">
  <img src="assets/intothebox-logo.png" width="96" alt="Logo do IntoTheBox" />
  <h1>IntoTheBox</h1>
  <p>Frontend Android com visual de console para emuladores e jogos nativos, feito para controle e toque.</p>
  <p><a href="README.md">English</a> · <strong>Português (BR)</strong></p>
  <p>
    <a href="https://github.com/Mineminutos/IntoTheBox/releases/latest">
      <img src="https://img.shields.io/badge/Download-%C3%9Altimo%20APK-26EC46?style=for-the-badge&logo=android&logoColor=white" alt="Baixar último APK" />
    </a>
  </p>
  <p><sub>Android 8.0+ · Interface horizontal para celular, tablet e portátil · Bilíngue (EN / PT-BR) · Gratuito e sem anúncios</sub></p>
</div>

---

## Prévia

<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/preview-home.png" alt="Tela inicial do IntoTheBox" /><br />
      <sub><strong>Tela Inicial</strong> — Fundo dinâmico 16:9, brilho neon no foco e widgets ao vivo de FPS, RAM, temperatura e relógio</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-library.png" alt="Biblioteca completa do IntoTheBox" /><br />
      <sub><strong>Biblioteca Completa</strong> — Capas 1:1 limpas, filtro lateral por console, anel de armazenamento e grade de 4, 5 ou 6 colunas</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="assets/preview-guide.png" alt="Guia flutuante do IntoTheBox" /><br />
      <sub><strong>Guia Rápido</strong> — Jogos recentes, emuladores detectados, monitoramento ao vivo e troca rápida da cor de destaque</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-artwork-crop.png" alt="Recorte interativo de capa do IntoTheBox" /><br />
      <sub><strong>Busca e Recorte de Arte</strong> — Filtro por proporção/resolução e ajuste completo com arrasto e zoom sem pré-corte</sub>
    </td>
  </tr>
</table>

---

## Recursos

- **Tela de Abertura e Idiomas (Inglês / Português BR)**
  - Tela de abertura animada com som inicial opcional e ícone de abertura no padrão Android 12+.
  - Detecta o idioma do sistema automaticamente (com **Inglês** como padrão fora de aparelhos em português) e permite alternar entre `Automático (Sistema)`, `English` e `Português (BR)` em **Gerenciar > Perfil, Tema & Launcher**.

- **Controle e Toque Sem Conflito**
  - **Controle**: navegue com D-Pad ou analógico esquerdo, abra direto com **A**, use **Menu / Start** para opções do jogo, **View / Select** para trocar o emulador, **X** para favoritar, **Y** para buscar, **LB / RB** para mudar de aba e **Guia** para abrir o painel lateral.
  - **Toque**: o 1º toque seleciona o card e atualiza o fundo `16:9`; o 2º toque no card selecionado abre o jogo; segurar o toque abre as opções.
- **Brilho Neon e Modo Launcher**
  - HUD flutuante limpo no topo, halo neon ao redor do item em foco com cores personalizáveis, sons de navegação opcionais, fundos `16:9` com transição suave e opção de definir o **IntoTheBox** como tela inicial padrão do Android.
- **24 Plataformas de Console + Jogos e Ports Android**
  - Organiza ROMs por pastas desde portáteis 8-bit (Game Boy, GBC, GBA, NES, SNES, Mega Drive, Arcade, PS1, N64, Dreamcast, Saturn, NDS) até PS2, GameCube, Wii, Wii U, 3DS, PS Vita e Nintendo Switch.
  - Detecta jogos Android (`CATEGORY_GAME`) automaticamente e traz seletor manual para adicionar ports ou outros aplicativos.
  - Compatível com os principais emuladores Android e núcleos do RetroArch, troca de emulador por jogo e cadastro de APKs customizados. Veja a lista em [Sistemas Suportados](SUPPORTED_SYSTEMS.md).
- **Busca Automática em 1:1 e Recorte Manual**
  - Ao escanear jogos, prioriza capas quadradas `1:1` (`1024×1024` e `512×512`) no **SteamGridDB**, **ScreenScraper.fr**, **Libretro Thumbnails**, **Steam CDN** e **Wikipedia**, só usando pôsteres verticais quando não existir opção quadrada.
  - Na troca manual, permite filtrar por `Todos`, `1:1 / 16:9` ou `600×600+` (`16:9 HD`), importar imagem do aparelho e enquadrar a imagem inteira com arrasto e zoom antes de salvar em `600×600` (`1:1`) ou `1920×1080` (`16:9`).
- **Integração com RetroAchievements**
  - Conecte seu usuário e Web API Key em **Gerenciar > Contas & Fontes** para exibir sua foto de perfil e contagem de troféus desbloqueados no topo e no Guia.
- **Widgets de Desempenho e Organização**
  - Medição ao vivo de FPS com gráfico de linha, taxa de atualização (`Hz`), uso de RAM, temperatura da bateria, espaço livre, controle conectado e seção **Jogos ocultos** para restaurar jogos ocultados na biblioteca.

---

## Configuração Rápida

1. Baixe e instale o `.apk` mais recente em [Releases](https://github.com/Mineminutos/IntoTheBox/releases/latest).
2. Abra **Gerenciar > Pastas e ROMs**:
   - Conceda acesso aos arquivos (ou escolha a pasta pelo seletor **Pasta SAF / SD**).
   - Toque em **Criar pastas de consoles** para gerar a estrutura padrão em `/storage/emulated/0/ROMs` (`switch/`, `ps2/`, `gc/`, `psp/`, `gba/`, etc.) ou aponte para sua pasta atual.
3. Coloque suas ROMs nas subpastas correspondentes e toque em **Escanear biblioteca agora**.
4. *(Opcional)* Em **Gerenciar > Contas & Fontes**, insira suas chaves de **SteamGridDB**, **ScreenScraper.fr** e **RetroAchievements**.

---

## Requisitos

- **Mínimo**: Android 8.0 (API 26) ou superior · 2 GB de RAM · Tela em modo horizontal ou controle
- **Recomendado**: Android 10 ou superior · 4 GB+ de RAM

---

## Créditos e Aviso Legal

- **[RetroAchievements](https://retroachievements.org/)** — Sincronização de troféus e avatar via Web API oficial com sua chave pessoal.
- **[SteamGridDB](https://www.steamgriddb.com/)** e **[ScreenScraper.fr](https://www.screenscraper.fr/)** — Capas `1:1` e fundos `16:9` usando suas credenciais.
- **[Libretro Thumbnails](https://thumbnails.libretro.com/)**, **Steam Store CDN** e **[Wikipedia](https://www.wikipedia.org/)** — Fontes públicas configuráveis dentro do app.
- Desenvolvido com **Jetpack Compose**, **Material Icons**, **Room** e **Coil**.

O IntoTheBox é apenas um launcher/frontend independente. **Não inclui ROMs, arquivos de BIOS nem emuladores embutidos.**

Veja também: [Sistemas Suportados](SUPPORTED_SYSTEMS.md) · [Política de Privacidade](PRIVACY_POLICY.md)

---

## Código-Fonte e Nota de Esclarecimento

- **Status do código-fonte**: este repositório publica apenas os lançamentos oficiais (`.apk`) e a documentação do projeto (**código fechado / release-only**). A abertura pública do código está prevista para quando o app estiver funcional e amplamente testado em uso real — provavelmente a partir da versão **2.0**. Evite abrir *issues* solicitando o código-fonte até lá.
- **Uso de IA no desenvolvimento**: este projeto utiliza inteligência artificial e foi desenvolvido com o auxílio do **Google Antigravity**.
