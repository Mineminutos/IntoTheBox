<div align="center">
  <img src="assets/intothebox-logo.png" width="96" alt="Logo do IntoTheBox" />
  <h1>IntoTheBox</h1>
  <p>Frontend Android para emuladores e jogos nativos, feito para controle e tela de toque.</p>
  <p><a href="README.md">English</a> · <strong>Português (BR)</strong> · <a href="https://mineminutos.github.io/IntoTheBox/pt-br/">Site oficial</a></p>
  <p>
    <a href="https://github.com/Mineminutos/IntoTheBox/releases/latest">
      <img src="https://img.shields.io/badge/Download-%C3%9Altimo%20APK-26EC46?style=for-the-badge&logo=android&logoColor=white" alt="Baixar último APK" />
    </a>
  </p>
  <p><sub>Android 8.0+ · Paisagem · Inglês, Português (BR) e Espanhol · Gratuito, sem anúncios</sub></p>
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
      <img src="assets/preview-guide.png" alt="Guia flutuante do IntoTheBox" /><br />
      <sub><strong>Guia rápido</strong> — Últimos jogos abertos, emuladores instalados, leitura de hardware e cor de destaque</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-artwork-crop.png" alt="Recorte interativo de capa do IntoTheBox" /><br />
      <sub><strong>Troca e recorte de arte</strong> — Busca online com filtro de tamanho e ajuste livre de zoom e enquadramento</sub>
    </td>
  </tr>
</table>

---

## Recursos

O IntoTheBox reúne jogos de emulador e jogos nativos do Android numa interface horizontal pensada para portáteis, celulares com controle acoplado e tablets. No controle, você navega pelo D-Pad ou analógico esquerdo, abre o jogo com `A`, chama as opções em `Menu / Start`, troca o emulador daquele jogo no `View / Select`, favorita no `X`, pesquisa no `Y`, alterna abas com `LB / RB` e abre o painel lateral pelo botão `Guia`. Na tela de toque, o primeiro toque só seleciona o card e atualiza o fundo `16:9`; o segundo toque abre o jogo e segurar abre o menu de opções — assim ninguém inicia nada por esbarrão ao rolar a biblioteca.

A varredura lê pastas dedicadas de 24 plataformas, dos sistemas 8-bit e 16-bit (Game Boy, GBC, GBA, NES, SNES, Mega Drive, Master System, Game Gear, PC Engine, Atari 2600 e Arcade) até PS1, N64, Saturn, Dreamcast, NDS, PSP, PS2, GameCube, Wii, Wii U, 3DS, PS Vita e Nintendo Switch. O app já traz perfis de abertura para os emuladores standalone mais usados e núcleos do RetroArch, além de aceitar qualquer APK cadastrado manualmente (lista completa em [Sistemas suportados](SUPPORTED_SYSTEMS.md)). Jogos Android entram pela detecção automática do sistema ou por escolha manual na lista de pacotes instalados, útil para ports e apps fora da Play Store.

- Prioridade para capas `1:1`: ao escanear a biblioteca na SteamGridDB, ScreenScraper.fr, Libretro Thumbnails, Steam CDN e Wikipedia, a busca tenta primeiro artes quadradas (`1024×1024` ou `512×512`) e só recorre a pôsteres em outros formatos quando não existe capa `1:1`.
- Enquadramento manual sem pré-corte: na busca manual de capa ou fundo, você filtra entre `Todos`, `1:1 / 16:9` e `600×600+` (`16:9 HD`), importa imagens do próprio aparelho e move ou aplica zoom sobre a imagem inteira antes de salvar em `600×600` (`1:1`) ou `1920×1080` (`16:9`).
- RetroAchievements integrado: preenchendo usuário e Web API Key nas configurações, o topo da tela inicial e o guia lateral passam a exibir seu avatar e a contagem de troféus desbloqueados.
- Painéis, abertura, assistente inicial e idiomas: os blocos da tela inicial medem FPS com linha de histórico, taxa de atualização (`Hz`), uso de RAM, temperatura da bateria, espaço livre e controle conectado. Na primeira abertura, um assistente em 6 etapas guia idioma, nome e avatar de perfil (padrão, avatares prontos ou foto do aparelho), escolha dos emuladores que você quer na biblioteca mesmo antes de instalar o app, criação automática das pastas em `ROMs/` ou seleção manual depois, cor de destaque e conexão opcional com RetroAchievements e buscadores de capa. O aplicativo também traz tela de abertura animada com som inicial opcional, modo launcher padrão do Android, chave para ativar ou desativar cada console em `Gerenciar > Emuladores`, lista de jogos ocultos restauráveis (`Gerenciar > Jogos ocultos`) e troca de idioma em `Gerenciar > Perfil, Tema & Launcher` (`Automático (Sistema)`, que adota inglês fora de sistemas em português ou espanhol, `English`, `Português (BR)` e `Español`).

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
