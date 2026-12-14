<div align="center">
  <img src="assets/intothebox-logo.png" width="96" alt="Logo do IntoTheBox" />
  <h1>IntoTheBox</h1>
  <p>Frontend Android para emuladores, jogos de PC e títulos nativos, feito para controle e tela de toque.</p>
  <p><a href="README.md">English</a> · <strong>Português (BR)</strong> · <a href="https://mineminutos.github.io/IntoTheBox/pt-br/">Site oficial</a></p>
  <p>
    <a href="https://github.com/Mineminutos/IntoTheBox/releases/latest">
      <img src="https://img.shields.io/badge/Download-APK%20v1.3.0-26EC46?style=for-the-badge&logo=android&logoColor=white" alt="Baixar APK v1.3.0" />
    </a>
  </p>
  <p><sub>Android 8.0+ · Paisagem · Inglês, Português (BR) e Espanhol · 29 plataformas · Gratuito, sem anúncios</sub></p>
</div>

---

## Prévia

<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/preview-home.png" alt="Tela inicial do IntoTheBox" /><br />
      <sub><strong>Tela inicial</strong> — Papel de parede 16:9 por jogo, foco iluminado e medidores de FPS, RAM, temperatura e relógio</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-library.png" alt="Biblioteca completa do IntoTheBox" /><br />
      <sub><strong>Biblioteca</strong> — Capas quadradas (1:1), filtro lateral por plataforma, uso de armazenamento e grade de 4, 5 ou 6 colunas</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="assets/preview-game-hub.png" alt="Tela de Hub do Jogo no IntoTheBox" /><br />
      <sub><strong>Hub do Jogo</strong> — Capa em caixinha de CD, tempo jogado e conquistas do RetroAchievements, sinopse, classificação indicativa e barra de ações</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-guide.png" alt="Guia flutuante do IntoTheBox" /><br />
      <sub><strong>Guia rápido</strong> — Últimos jogos abertos, emuladores instalados, leitura de hardware e cor de destaque</sub>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src="assets/preview-artwork-crop.png" alt="Recorte interativo de capa do IntoTheBox" width="60%" /><br />
      <sub><strong>Troca e recorte de arte</strong> — Busca online com filtro de tamanho e ajuste livre de zoom e enquadramento</sub>
    </td>
  </tr>
</table>

---

## Recursos

O IntoTheBox reúne jogos de emulador, atalhos de PC e aplicativos nativos do Android numa interface horizontal pensada para portáteis, celulares com controle acoplado e tablets. No controle, você navega pelo D-Pad ou analógico esquerdo, abre o jogo ou a tela de detalhes com `A`, chama as opções em `Menu / Start`, escolhe o emulador no `View / Select`, favorita no `X`, pesquisa no `Y`, alterna abas com `LB / RB` e abre o painel lateral pelo botão `Guia`. Na tela de toque, selecionar um título pela Biblioteca abre o **Hub do Jogo** com informações completas, sem iniciar emuladores por esbarrão ao rolar a lista.

A varredura reconhece 28 plataformas de console e PC, dos clássicos 8-bit e 16-bit (Game Boy, GBC, GBA, NES, SNES, Mega Drive, Master System, Game Gear, PC Engine, Atari 2600 e Arcade) até PS1, N64, Saturn, Dreamcast, NDS, PSP, PS2 (`NetherSX2`, `ArmSX2`, `Play!`), GameCube, Wii, Wii U, 3DS, PS Vita, Xbox Original (`hakuX`), Xbox 360 (`Xendroid / Xendroid+`, `aX360e`, `Xenia`), PlayStation 3 (`aPS3e`, `RPCSX`), Nintendo Switch (`Eden`, `Citron`, `Sudachi`, `Yuzu`) e PC / Windows (`GameHub`, `Winlator`, `GameNative`, `MiceWine`, `Horizon Emu`), além de jogos Android nativos somando 29 plataformas (lista completa em [Sistemas suportados](SUPPORTED_SYSTEMS.md)).

- Tela de Hub do Jogo: clicar em um jogo pela Biblioteca abre a ficha completa com fundo desfocado, sinopse e selo de classificação indicativa (ClassInd / ESRB / PEGI), capa em estilo caixa física, estatísticas de tempo jogado e conquistas do RetroAchievements com as 5 insígnias recentes, capturas locais e janela de detalhes em duas colunas.
- Volta direta ao IntoTheBox ao fechar o jogo: ativada em `Gerenciar > Perfil, Tema & Launcher`, inicia os emuladores compatíveis direto na emulação (`--pause-menu-exit` no PPSSPP e `EmulationActivity` direta no Switch, 3DS, Dolphin, NetherSX2, melonDS e DraStic) e devolve você direto ao frontend em tela cheia ao sair.
- Prioridade para capas `1:1` e recorte livre: a busca automática consulta SteamGridDB, ScreenScraper.fr, Libretro Thumbnails, Steam CDN e Wikipedia (`1024×1024` ou `512×512` primeiro). No editor manual, você filtra por proporção, importa fotos do aparelho e ajusta zoom e posição antes de salvar em `600×600` (`1:1`) ou `1920×1080` (`16:9`).
- Painéis, assistente inicial e suporte `4:3`: blocos da tela inicial medem FPS com linha de histórico, `Hz` da tela, RAM, temperatura da bateria, espaço livre e controle conectado. Na primeira abertura, um fluxo em 6 etapas guia idioma (`Automático`, `Português (BR)`, `English`, `Español`), perfil, escolha de plataformas, criação automática ou manual das subpastas em `ROMs/`, cor de destaque e conexão opcional com RetroAchievements e buscadores de arte.

---

## Configuração rápida

1. Baixe e instale o `.apk` mais recente em [Releases](https://github.com/Mineminutos/IntoTheBox/releases/latest).
2. Siga as 6 etapas da tela de boas-vindas ao abrir o app pela primeira vez para escolher o idioma, montar seu perfil, marcar os emuladores desejados, criar automaticamente as subpastas dentro de `ROMs/` (ou pular para apontar manualmente depois), definir a cor do sistema e conectar RetroAchievements, SteamGridDB ou ScreenScraper se quiser.
3. Copie suas ROMs para as pastas correspondentes dentro de `/storage/emulated/0/ROMs` (`switch/`, `ps2/`, `gc/`, `psp/`, `gba/`, etc.).
4. Se precisar alterar pastas, ativar outros consoles, adicionar chaves ou refazer o assistente inicial depois, acesse `Gerenciar`.

---

## Requisitos

Roda a partir do Android 8.0 (API 26) com 2 GB de RAM em modo horizontal, usando controle ou tela de toque. Para bibliotecas maiores e emulação de plataformas mais pesadas, o recomendado é Android 10 ou superior com 4 GB+ de RAM.

---

## Créditos e aviso legal

Os dados de conquistas e foto de perfil vêm da Web API oficial do [RetroAchievements](https://retroachievements.org/), consultada com a chave da sua própria conta. As capas `1:1` e os fundos `16:9` vêm da [SteamGridDB](https://www.steamgriddb.com/) e do [ScreenScraper.fr](https://www.screenscraper.fr/) mediante suas credenciais, somados às bases públicas [Libretro Thumbnails](https://thumbnails.libretro.com/), Steam Store CDN e [Wikipedia](https://www.wikipedia.org/). Interface construída com Jetpack Compose, Material Icons, Room e Coil.

O IntoTheBox é um frontend independente e não inclui ROMs, arquivos de BIOS, artes protegidas nem emuladores embutidos. Mais informações em [Sistemas suportados](SUPPORTED_SYSTEMS.md) e na [Política de privacidade](PRIVACY_POLICY.md).

---

## Código-fonte e nota de esclarecimento

Este repositório publica apenas os arquivos `.apk` de cada lançamento e a documentação de uso. O código-fonte segue fechado por enquanto, enquanto o aplicativo passa por testes em diferentes aparelhos e ajustes de estabilidade; a previsão é abrir o código quando o projeto atingir uma versão madura e amplamente testada, provavelmente na `2.0`. Evite abrir *issues* apenas para solicitar o código-fonte antes disso.

Este projeto utiliza inteligência artificial e foi desenvolvido com o auxílio do Google Antigravity.
