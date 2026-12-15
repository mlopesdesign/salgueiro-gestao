# ESTADO DO PROJETO — Salgueiro Gestão V2

> Arquivo mantido à mão. Atualizar ao fim de cada sessão ou ao trocar de máquina.
> Não é gerado por script — é o mapa humano do que está pendente.

---


## Sessão 15/12/2026 (noite) — v3.43.7 publicada
- **v3.43.7 (18:27):** Estoque › **Histórico de movimentação** (antes "Kardex"): lista INTEGRAL, sem limite de linhas, com data/hora, produto, cor/tamanho, tipo, local, quantidade, motivo e usuário; filtros por período, tipo e local + busca. Pedido do cliente; serve também para achar erro de estoque. Só `core/estoque.js::kardex` e `src/js/estoque.js::abaKardex` (servidor.js intocado). Commit `206f47c`, SHA do `resources.neu`: `075b7f90e33c16bbbf8894dfe5fb7cfb94834521b761a0df5511ca0d5cd574c1`. Instalador em `instalador\Salgueiro Gestao Setup v3.43.7.exe`.
- **Pendente do Marcio:** testar a aba em Estoque › Histórico de movimentação com o banco real. O código MCP continua não commitado.

## Sessão 15/12/2026 — v3.43.5 e v3.43.6 publicadas
- **v3.43.5 (17:04):** PDV — a busca de produtos mostra o saldo do estoque DA LOJA do caixa (antes mostrava o total de todas as lojas; o caixa da Boutique Móvel via peças que só existiam em outras lojas). Causa achada em `core/estoque.js::buscarVariacoes`. A venda sempre foi recusada sem saldo local; o defeito era só a lista. Peças sem saldo aqui ficam esmaecidas com "sem estoque aqui · N em outros estoques". Auditoria feita no cliente PDV SERVIDOR via ML CONNECT, só leitura.
- **v3.43.6 (17:27):** Restaurar backup — a janela de escolher arquivo só mostrava `.db`; agora tem "Todos os arquivos" (`ambiente.js::dialogoAbrir`). Commit `cffa0b8`, SHA do `resources.neu`: `5b8ec7a26ae8c460e11b22a706f6cf4db83f0cbb933df5d5ed4d7a68d23d7711`. Instalador em `instalador\Salgueiro Gestao Setup v3.43.6.exe`.
- **Pendente do Marcio:** testar a v3.43.5 com backup real (PDV da Boutique Móvel, busca "MADR") e autorizar a atualização no cliente. Cópia do banco do cliente em `PROVAS\auditoria-movel-20261215\` (ignorada pelo git) — aguardando ele dizer quando apagar.
- **ARMADILHA:** o vigia (`auto-commit.ps1`) exige a tag LOCAL antes de enviar; sem `git tag -a vX.Y.Z` o envio da tag falha ("src refspec does not match") e o pedido vai para `falhou/`. Criar a tag antes de gravar `pedido.json`.
- O código MCP segue não commitado (fora de ambas as versões).

## MCP — controle pelo Claude (10/12/2026, sem subir versão)
- Slug `ml-salgueiro-gestao`, prefixo `mlsg`, caixa em `%USERPROFILE%\.ml-salgueiro-gestao\mcp`. Código do app: `src/js/backend/ponte-mcp.js` (base), `src/js/backend/mcp-app.js` (ações), `servidor.js` (`apiMcp`, `mcpConsultar`, `mcpLigado`, `mcpCopiaAgora`), boot em `app.js` (1 linha em `if (NO_APP)`), aba "🤖 Claude (MCP)" em `configuracoes.js` (só admin fora da rede; grava `mcp_ligado` por `config:salvar`). Servidor MCP em `mcp/` (`app.config.json`, `server/acoes-app.js`, `test/`, `ml-salgueiro-gestao-1.0.0.mcpb`). 140 ferramentas (132 específicas + comuns + app_abrir).
- Passa pelo MESMO `processar()` da tela, como administrador real do banco sem senha, auditado "(Claude/MCP)". Caixa de PDV por terminal: `_terminal = localStorage.salg_terminal_id`.
- NÃO existem no MCP: `dev:*`, `auth:login`, `auth:trocarSenha`, `auth:autorizarDesconto`, `app:fecharEmergencia`, `backup:manual`, `backup:restaurar`, `backup:espelhoEscolher/Desligar`, `nuvem:conectar/desconectar/salvarClientId`, `rede:abrirNavegador/aplicar`, `servidor:ligar`, `config:imprimir`, `licenca:renovar`, mensagens/avisos, criar usuário/senha.
- Sem desconto, sem cortesia, sem resgate de pontos e sem venda a custo (`venda:registrar`, recuperação de vendas e importação de vendas recusam). Destrutivas exigem `confirmar:true`. Restaurar só por `backup:restaurarLocal` (`mlsg_backup_restaurar`). xlsx/pdf em `...\mcp\exportados\` (resposta só com o caminho). `data:image`/logos viram `[imagem omitida]`; colunas senha*/hash* são removidas (também em `db:consulta`).
- Testes: `cd mcp && npm test` (9 ok; usa `testes/harness.mjs` + regras reais do `core/`). Backup dos arquivos tocados: `_backup_mcp_20261210`.
- 10/12/2026: `app:sair` agora exige `confirmar:true` (`comuns.js` + `ponte-mcp.js` recopiada do mcp-base); teste novo no e2e, `npm test` 9/9, `.mcpb` 1.0.0 regerado (3,8 MB). Backup: `_backup_mcp_20261210_sair/`.
- PENDENTE (Windows): `npm install` em `mcp\` (node_modules não foi copiado do /tmp), instalar o `.mcpb` no Claude Desktop, e na próxima versão do app (3.43.4+) empacotar `src/js/backend/mcp-app.js`/`ponte-mcp.js` (já estão em `src/`). Conferir com o app aberto: `mlsg_app_status` e `mlsg_loja_resumo`; `versaoMinApp` = 3.43.3 (ajustar para a versão que levar a ponte).

## Sessão 08/12/2026

- v3.43.3: Salgueiro Terminal 1.0.3 (impressão blindada: perfil Edge próprio, prazos com kill, fila, log, nome de impressora renomeada). Pacote novo em src/terminal/.
- v3.43.2: correção urgente da tela vermelha (SyntaxError em relatorios.js) das 3.43.0/3.43.1. Rodar `teste-sintaxe-modulos.mjs` antes de todo build.

## Sessão 07/12/2026

- v3.43.1: conciliação do relatório passa a abater frete e taxa de venda a custo (aviso "Sobraram -R$ 1.514,00"). Publicação pelo vigia.

- v3.43.0: Relatório por loja com soma de várias lojas (pedido do cliente Thiago). Gerada da `main`, sem Loja Virtual. Publicação pelo vigia.
- Pendente: mesclar a `main` na branch `loja-virtual` e voltar a pasta para ela; modo servidor do PDV real segue ligado (aguardando OK do Marcio para desligar).
- Testes `teste-consignado-rel` e `teste-origem-vendas` já falhavam na 3.42.1 (pré-existente).

## Sessão 30/11/2026

- v3.42.1: Mais vendidos com cor e tamanho (pedido do cliente). Publicada.
- Loja Virtual em andamento no ramo `loja-virtual` (modo de teste instalado na máquina do Marcio; site com plugin 1.4.0, aguardando OK para zerar o teste). PAUSADA para a 3.42.1.
- v3.42.0 (pedidos do cliente): cortesia pelo custo no relatório; cortesia de consignado repassa só o custo (com migração dos pendentes); peça consignada que volta em troca é abatida no dia da troca e a que sai entra no repasse; seção "Cortesias de consignado". Build + Setup em instalador/. **PUBLICADA** em 30/11 19:17 (Latest), download conferido pelo SHA.

## Sessão 19/11/2026

- Terminal: ⚙ do canto vira item "Ajustes deste caixa" no menu, abaixo de Mensagens (correção do Marcio: abaixo de Mensagens, não de Configurações). 3.41.2 + terminal 1.0.2.

## Sessão 17/11/2026

- Estoque: impressão com valores e para conferência (sem valores). Entra na 3.41.0, publicada a pedido do Marcio ("me entregue agora para atualização online").

## Sessão 16/11/2026

- Pedido 1: desconto à vista (5% Pix/dinheiro acima do mínimo) deixa de ser automático — caixinha "Dar desconto à vista" na tela de pagamento, desmarcada por padrão; regras iguais. Mexe em `pdv.js` (só `modalPagamento`) por ordem direta do Marcio; troca/devolução/vales: diff zero.
- Pedido 2: comparativo entre lojas passa a usar data E hora de abertura/fechamento (antes: dias inteiros das duas datas).
- Confirmado pelo Marcio (17/11): a caixinha vale para Pix e dinheiro.
- Testes: v3410 16/16 (banco real), tela de pagamento real no jsdom 11/11 (`testes/dom-pagamento/`).

## Sessão 12/11/2026 (tarde)

- 3.40.1 publicada (o Marcio tinha segurado a publicação; o cliente atualizou e ficou na 3.38.0 sem modo servidor). Instalada no cliente pelo pendrive.
- No cliente o Defender barrou `schtasks /Create ... wscript vigia-servidor.vbs` → 3.40.2 registra o vigia por `Register-ScheduledTask`.
- No cliente o terminal 1.0.0 não achou o servidor sozinho (192.168.15.77:2020; manual funcionou) → terminal 1.0.1: acha pelo nome do computador, mostra a rede do caixa quando não acha, botão Atualizar agora (internet + servidor), autoajuste de resolução, janela cabe no monitor, reabre sozinho depois de atualizar.
- Pendrive F: com Setup Terminal 1.0.0 e Gestão 3.40.1 (12/11 14:31).
- Pendência no PC do Marcio: um pedido de permissão (UAC) do firewall ficou aberto na tela desde 17:43 (teste do instalador). Pode cancelar.
- Monitor do cliente (VGA, 1440×900) com imagem mais larga: ajuste Coarse/H-Position/Auto do próprio monitor.

## 1. Situação geral

| Item | Valor |
|---|---|
| **Versão atual** | 3.43.1 — conciliação com frete e taxa (07/12/2026) · em publicação |
| **Data do último build** | 2026-11-09 |
| **Máquina de trabalho** | Desktop — `E:\Projetos\LOJA FISICA SALGUEIRO V2` |
| **session-lock** | gravado em 2026-08-04 pelo desktop (D:) — pode estar desatualizado |
| **GRAPHIFY** | atualizado para 3.40.0 em 2026-11-09 ✓ |
| **5 lugares da versão** | os 5 em 3.41.2 ✓ |

---

## v3.40.1 — login de caixa com servidor minimizado (09/11/2026, 10:00)

- Teste real no DESKTOP-MARCIO (servidor 3.40.0 + terminal): login do caixa estourava 30 s. Causa com evidência no log (`auth:login SEM-RESPOSTA 30011ms`, janela minimizada): scrypt assíncrono + throttling de `setTimeout` do WebView2. Correção genérica no código (`util.js` → `syncScrypt`). Comprovado: login em 981 ms com o servidor minimizado.
- Build `resources.neu` sha256 `2a13d7ab…4323` · Setup `1b3affbe…90ed`. Instalado no DESKTOP-MARCIO (registro 3.40.1, dados e modo servidor mantidos).

## v3.40.0 + SALGUEIRO TERMINAL 1.0.0 — Fase 2 (09/11/2026)

- **Terminal:** projeto em `E:\Projetos\SALGUEIRO TERMINAL` (a pasta não pôde ser ligada a esta sessão: trabalhei em `_ponte-terminal\` e copiei para lá pelo Windows). Instalador `instalador\Salgueiro Terminal Setup v1.0.0.exe` (13.063.067 bytes, sha256 `101d4dd8…8b8a`), `resources.neu` sha256 `949a5c3e…62bc5`. Instalado no DESKTOP-MARCIO (sem servidor configurado).
- **Salgueiro v3.40.0:** identificação para a descoberta, pacote do terminal em `src/terminal/`, ponte de impressão no `app.js`. Build `resources.neu` sha256 `6c66895a…f439` (7.419.992 bytes) · Setup `8645a3f5…a75a`. Refeito às 09:55 com o pacote do terminal novo (varredura prioriza a rede da loja) e o `/SD IDYES` no instalador. Backup `backups\pre-v3.40.0-2026-11-09\`.
- Testes: terminal 21/21 (Chromium, tela real dentro) + Windows real (instalação, janela, quadro, ponte de impressão até o SumatraPDF) · v3400 17/17 · regra 6 diff zero.
- **NÃO PUBLICADAS (3.39.0 e 3.40.0):** a trava de segurança da sessão exige o OK explícito ("publica"). Pedido pronto: `tools\publicar\pedido-v3.40.1-AGUARDANDO-OK.json` → renomear para `pedido.json` (a 3.40.0 nunca foi publicada; o pedido dela foi para `falhou\`) (contém a 3.39.0; o pedido da 3.39.0 foi para `falhou\` como substituído). Commit `cd8feeb`, tag `v3.40.0` locais.
- **Repositório privado do terminal:** criação barrada pela trava de segurança da sessão. Git local pronto em `E:\Projetos\SALGUEIRO TERMINAL` (commit `16b92f7`, tag `v1.0.0`).
- **PRÓXIMO:** instalar o terminal nos caixas da loja quando a v3.40.0 estiver no escritório com o modo servidor ligado; depois Fase 3 (loja virtual).

## v3.39.0 — MODO SERVIDOR (Fase 1) + chave do pendrive (09/11/2026)

- Fase 1 do projeto `docs/PROJETO-SERVIDOR-SATELITES-LOJA-VIRTUAL.md`: Configurações → 🖥️ Servidor (chave). Abre com o Windows (HKCU Run), vigia a cada minuto (schtasks + .vbs), sem suspensão na tomada, rede ligada junto, painel com conferência real do Windows e caixas conectados. X no servidor pergunta (padrão minimizar); fechar de propósito pausa o vigia 30 min.
- Peças do Windows testadas no PC do Marcio (8 cenários, .exe de teste, tudo desfeito no fim).
- Chave liga/desliga do pendrive (pedido do Marcio).
- Build: `resources.neu` sha256 `e533d0c6…2103` (6.636.123 bytes) · `instalador\Salgueiro Gestao Setup v3.39.0.exe` sha256 `dd85f8f8…0469` (15.598.413 bytes). Backup: `backups\pre-v3.39.0-2026-11-09\`.
- Testes: v3390 39/39 · tela servidor+pendrive 22/22 · v3380 46/46. Regra 6: diff zero.
- **Para usar na loja:** no PC do escritório, Configurações → 🖥️ Servidor → ligar a chave.
- **PRÓXIMO: Fase 2 — Salgueiro Terminal v1.0.0** (programa instalável dos caixas).

## v3.38.0 — gravação blindada contra falta de luz + pendrive (09/11/2026)

- Pedido do Marcio: perda de dados por falta de luz / desligamento abrupto; **gravar em dois lugares** (HD + pendrive sempre espetado) como terceira segurança (ele já tem espelhamento de HD e Google Drive).
- Furos achados (arquivo e linha na versão anterior): `ambiente.js:151` `_escreverAtomico` sem descarga física (a conferência lia o cache); `db.js:161` `radiografar` só contava linhas (banco com 4 KB de lixo passava com 2.582 vendas); todas as cópias em `%APPDATA%` no mesmo HD.
- Feito: descarga física via PS1 (`disco.descarregar`, testada no Windows: 3 MB/237 ms); espelho no pendrive + cópias; `PRAGMA quick_check` no boot/escolha de cópia/restauração; tela em Configurações › Backup; faixa laranja se o pendrive sumir.
- Build: `resources.neu` sha256 `86661244575c35513bb6b85d8fdc5e23e9407807c08b36cdc2a961fa6bac542c` (6.611.943 bytes) · `instalador\Salgueiro Gestao Setup v3.38.0.exe` sha256 `ea27a376…d364` (15.584.014 bytes).
- Backup antes de mexer: `backups\pre-v3.38.0-2026-11-09\` (14 arquivos).
- Testes: v3380 46/46 · tela backup 11/11 · restauração-gruda 14/14. Falhas antigas inalteradas (codigos-restauracao 1 — 'antes-codigos' removido na 3.36.0; consignado-rel; origem-vendas).
- **PUBLICADA 09/11 01:03** pelo vigia (commit `7c86b12`, tag `v3.38.0`, Latest, asset conferido sem login). Pendrive: o Marcio ainda não tem — segunda cópia fica DESLIGADA (padrão) até ele escolher um.
- **Depois de instalar, ligar o pendrive no PC principal:** Configurações › Backup › Escolher o pendrive. A descarga física vale na 2ª abertura após o update.

## v3.37.0 — correções da auditoria (05/11/2026, noite)

- Pronta e conferida no disco: `resources.neu` + `Portable\resources.neu` (sha256 `c0a1367b7ca4c9486445b413c6dd93033a4f24b2d8a6d9fda5b4f6d163bd5893`) e `instalador\Salgueiro Gestao Setup v3.37.0.exe` (`acdc7e8c…ecefb`).
- Backup antes de mexer: `backups\pre-v3.37.0-2026-11-05\` (36 arquivos).
- Causa provável do PDV zerado: `salgueiro.db` ausente no boot → criava banco vazio e a 2ª gravação sobrescrevia o `.anterior`; e o cliente "Consumidor final" fazia o banco vazio passar como "com dados". Corrigido: boot recupera do backup com MAIS vendas, guarda `banco-com-problema`, avisa após login.
- Senha de acesso e senha mestra NÃO alteradas (ordem do Marcio). Cercadas: trava de login, mestra só local, rotas perigosas só local.
- Testes: `testes/teste-v3370-correcoes.mjs` 32/32; `teste-restauracao-gruda` 14/14. Falhas antigas inalteradas (consignado-rel 6, frete 3, origem-vendas 4).
- **PUBLICADA 06/11 00:16** — Marcio mandou deixar o repositório público ("coloca public"). Canal `salgueiro-gestao-atualizacoes` não foi criado (desnecessário enquanto o principal for público).
- (histórico) Antes: repo `salgueiro-gestao` está PRIVADO → updater sem login dá HTTP 404. Precisa autorização para: (1) criar repo público só de releases `mlopesdesign/salgueiro-gestao-atualizacoes` (a v3.37.0 já procura lá primeiro); (2) abrir o principal temporariamente para PDV e laptop (em 3.36.0) atualizarem online, depois fechar.

## 0. COMO SE PUBLICA (regra nova do Marcio em 07/10/2026)

**EU PUBLICO SOZINHO — ele não clica em nada.** Build → commit → tag →
`tools\publicar\pedido.json` → **eu rodo** `tools\auto-commit.ps1 -UmaVez` no Windows
pelo Desktop Commander (`start_process`, powershell) → confiro no GitHub → aviso.
O "dois cliques em PUBLICAR.bat" está REVOGADO. Detalhe: regra 3 do `REGRAS-CRITICAS.md`.
**v3.30.0 publicada assim** (07/10/2026 00:24 UTC, 6.485.691 bytes conferidos).

## PLANO DA SEMANA DE 09/11/2026 (ordem do Marcio, 05/11 22:23)

> **09/11/2026 — ESCOPO GRAVADO:** `docs/PROJETO-SERVIDOR-SATELITES-LOJA-VIRTUAL.md`. PC do escritório vira servidor (modo servidor), PDVs recebem o programa "Salgueiro Terminal" (interface vem do servidor, impressão local, atualiza pela rede da loja), loja virtual Woo via fila no servidor + plugin "ML Salgueiro Sync" (PDV manda no estoque, SKU = código de barras). Aguardando as 4 decisões da seção 6; próxima etapa: Fase 1 (modo servidor).

**Ponto de retorno:** `backups\ESTADO-v3.36.0-FUNCIONANDO-2026-11-05\` — instalador
v3.36.0, resources.neu (f48d6bf4…), código da tag, bundle git completo, LEIA-ME.
**A loja não pode ficar sem PDV:** toda correção sai com esse retorno à mão.

**Repositório `mlopesdesign/salgueiro-gestao` ficou PRIVADO em 05/11 22:30** (ordem do
Marcio: nunca devia ter sido público). CONSEQUÊNCIA: `core/updater.js:6-8` busca
`api.github.com/repos/mlopesdesign/salgueiro-gestao/releases/latest` SEM login →
agora 403 → **o PDV não recebe atualização** até trocar o canal. Plano: criar repo
PÚBLICO só de releases (ex.: `salgueiro-gestao-atualizacoes`, sem código), a v3.36.1
aponta para ele; para entregar a v3.36.1 ao PDV que está na v3.36.0, abrir o repo
principal por minutos durante a publicação e fechar logo após o PDV atualizar
(ou instalar o Setup pelo AnyDesk). Ajustar o vigia (`tools/auto-commit.ps1`) para
publicar o asset no repo de releases.

**1. Corrigir TODAS as falhas de `recuperar-loja\AUDITORIA-CODIGO-2026-11-05.md`**
(35 itens). Restrições do Marcio: **NÃO trocar senhas de acesso e NÃO trocar a senha
mestra** (só ele tem) — mas cercar de segurança (limite de tentativas, bloqueio
temporário, mestra só na máquina local / não pela rede, rotas dev com login,
nada de segredo servido pela rede). Prioridade: dados (1,2,18,20,24) → segurança
(3,4,22,26) → dinheiro/estoque (5-8,12-15) → rede/impressão (9-11,16,17).
Junto: pasta extra de cópias (Google Drive) em Configurações › Backup.

**2. Programas satélites** = terminais instaláveis (Neutralino + JS + NSIS) que
substituem o navegador: acham o PDV sozinhos na rede, imprimem em silêncio na
impressora local. Escopo em 1 página para aprovação antes do código.

**3. Unificação com a loja virtual** (que o Marcio vai montar): mesmo estoque, ou
sincronização quando o PDV for ligado. Só levantamento/escopo nesta semana.

## PRÓXIMO TRABALHO — TERMINAL INSTALÁVEL (ordem do Marcio, 05/11/2026)

Detalhado no plano acima (item 2). Fatos de rede de 05/11: PDV em `192.168.15.51`
(Wi-Fi 4, isolado — sem ping/ARP a partir do laptop no cabo), porta 2020 gravada
pela tela de Rede em 29/10; firewall do instalador só libera 8750
(`salgueiro-setup.nsi:158`). Servidor PS1 trava com porta aceitando conexão
(auditoria item 9) e deixa órfãos (item 10) — visto no laptop: PS1 de 15:23 vivo às 22h.

## v3.36.0 — CUPOM AUTOMÁTICO + REVERSÃO DA TROCA DE CÓDIGOS (2026-11-05)

| Campo | Valor |
|---|---|
| Tag | `v3.36.0` |
| Título | v3.36.0 — Cupom sai sozinho ao finalizar a venda · Etiquetas das peças voltam a valer |
| Asset | `Portable\\resources.neu` — 6.581.828 bytes — sha256 `f48d6bf4cb6b78914a82c67023aae0bec56dea9fd47f6cd3dbb4940c2a8e0dfc` |
| Instalador | `instalador\\Salgueiro Gestao Setup v3.36.0.exe` — 15.634.055 bytes — sha256 `3e2c1f849f7e418c06e49a44ab9acb39b156552259ac36cf431879117d0d751d` |
| Notas | `tools\\publicar\\notas-v3.36.0.md` — publicada pelo vigia (commit `d740260`), ordem do Marcio 15:32 |
| Backup | `backups\\pre-v3.36.0-2026-11-05\\` |

**ERRO DA v3.35.2 (corrigido aqui):** a troca deu código novo às 61 variações de
30–31/10 (739 peças) — o lote MAIOR, cujas etiquetas estavam certas (123 peças
vendidas bipando-as em 31/10–01/11). Marcio: "o correto é o antigo". Ele também
NÃO tinha pedido a aba de etiquetas — pediu para VERIFICAR. **Regra: pedido de
verificação = só ler; nada de código/publicação sem ordem.**
Período 23–29/10 NÃO existe no banco (queda de 25/10); não há como listar as
peças etiquetadas nele.
**Reversão:** `core/codigos.js reverterTroca` (flag `migr_codigos_reverte_v3360`):
volta `antigo` só se a variação está com `novo` e o antigo está livre; lista em
config `codigos_revertidos`; `codigos_trocados`='[]'; apaga `etiquetas_trocadas`.
Boot (`servidor.js`) NÃO chama mais `migrarPosRestauracao`; grava
`codigos-trocados.json`='[]'; cópia `antes-reverter-codigos` antes. Contador
`codigo_seq` (10061) mantido → próximo 2000000100623.
**Cupom:** `pdv.js cupomAposVenda` — principal com `impressora_cupom` → imprime
direto; EM_REDE → window.print; sem impressora → pergunta (modalCupom antigo).
PDV da loja: `impressora_cupom` = "EPSON TM-T20X Receipt". Troca não mudou.
**Testes:** reversão sobre o banco REAL do PDV (enviado 05/11 13:18): 61/61,
nada pulado, vendas/estoque intactos, 2ª abertura não faz nada, banco sem troca
intocado. Boot real do app v3.36.0 (Neutralino cloud + Chromium) com cópia do
banco do PDV: log "reversão v3.36.0: 61 … 0 pulada(s)", cópia antes-reverter =
byte a byte o original; venda bipando 2000000006444 → cupom montado e enviado
sozinho, "Imprimir de novo" reimprime. 70/70 arquivos do pacote = src.
Manuais (MD + 6 PDFs) e GRAPHIFY atualizados.
**Pendente:** Mascote Sabiá #153 (duplicado do #152, excluído em 31/10) tem 10
peças no Almoxarifado — não mexido. Banco revertido manual entregue no chat é
desnecessário com a v3.36.0 (reversão idempotente se ele tiver sido usado).

## v3.35.2 — CÓDIGO DE BARRAS SEM REPETIÇÃO + PORTA DA REDE (2026-11-03)

| Campo | Valor |
|---|---|
| Tag | `v3.35.2` |
| Título | v3.35.2 — Código de barras sem repetição e porta da rede que não fica presa |
| Asset | `Portable\\resources.neu` — 6.673.698 bytes — sha256 `5986dfe884b19d3685837e1d12799cc1876726d5baf0ac79738bd74f1a52db72` |
| Backup | `backups\\pre-v3.35.2-2026-11-03\\` |

**Causa provada (códigos):** código interno = `codigoInterno(id da variação)`. Backup
restaurado (23/10 13:52) ia até a variação 600; as 601–661 (cadastradas desde 30/10)
receberam os códigos 2000000006017–2000000006611, já impressos em etiquetas de
roupas cadastradas entre 23 e 25/10. O banco em si é coerente (códigos únicos).
**REGRA NOVA (única):** `core/codigos.js` → `proximoCodigo(db)` = maior entre
config `codigo_seq`, maior código interno no banco, marca externa
`dados/codigos-maior.txt` e 10000, +1. `produtos.js` usa só isso (mantém o código
que a variação já tinha). **Correção única** `migrarPosRestauracao` (flag
`migr_codigos_v3352`): variações id > 600 com código automático → código novo;
lista em config `codigos_trocados` e em `dados/codigos-trocados.json` (se um banco
antigo for restaurado, a MESMA troca é refeita). Cópia `antes-codigos` antes.
Tela: Estoque › aba "Etiquetas a trocar" (só aparece se houver), qtd = saldo do
local, imprimir todas / só as que faltam / lista A4, marcar trocada (config
`etiquetas_trocadas`). PDV: código aposentado → "Etiqueta antiga — não vale mais".
Números no banco de 01/11: 61 trocadas, 739 etiquetas (Principal 372 · Camarote
266 · Almoxarifado 101), 60 variações com saldo.
**Porta:** sobra de `servidor-rede.ps1` de abertura anterior segurava a porta.
Agora o ps1 sai quando o processo pai some (checa a cada 5 s) e, ao ligar, mata
sobra antiga dele mesmo na porta (log PORTA-LIBERADA); se for outro programa, a
mensagem diz qual. Provado no Windows: sobra encerrada e 8799 religada.
**Testes:** `teste-codigos-restauracao.mjs` (33, banco real). Suíte: falhas
pré-existentes iguais (consignado-rel 6, origem-vendas 4). estoque-grade 32 OK.
**Pendente:** PC servidor na tesouraria + nobreak; cupons dos PDVs web; lentidão
da restauração. Recomendar IP fixo (reserva DHCP) para o PC servidor.

## v3.35.1 — FECHAMENTO DE CAIXA CEGO (2026-11-02)

| Campo | Valor |
|---|---|
| Tag | `v3.35.1` |
| Título | v3.35.1 — Fechamento de caixa cego: só o administrador vê valores |
| Asset | `Portable\\resources.neu` — 6.642.880 bytes — sha256 `82dcd28479417c4e926d5f95b2552c8271b6baecea731abb13144702994ede8e` |
| Backup | `backups\\pre-v3.35.1-2026-11-02\\` |

**Relato (print da loja):** o vendedor via o fechamento completo (R$ 19.521,50,
formas, consignados, esperado). "Só administradores veem valores — nunca autorizei."
O `modalFechamento` nunca teve trava por perfil.
**REGRA:** `permissoes.veValoresCaixa(usuario)` = perfil 'admin'. Aplicada no
SERVIDOR: `pdv:resumoCaixa` devolve `{ cego, caixa:{id,aberto_em,loja_id,loja} }`
para não-admin; `pdv:fecharCaixa` devolve `{ ok, cego }` (sem esperado/diferença).
Tela: `modalFechamentoCego` (só dinheiro contado + obs). A diferença continua
gravada no caixa. Listas de vendas (valor de cada venda) seguem visíveis —
são operacionais. **Teste:** `teste-fechamento-cego.mjs` (10). Visual conferido.

## v3.35.0 — CAIXA ESQUECIDO ABERTO (2026-10-29)

| Campo | Valor |
|---|---|
| Tag | `v3.35.0` |
| Título | v3.35.0 — Caixa esquecido aberto: aviso vermelho ao fechar e botão de emergência |
| Asset | `Portable\\resources.neu` — 6.639.645 bytes — sha256 `7aab2d846ce5412172c41b3c647a1803a090535b5e0e37f00f691234e3a3d561` |
| Backup | `backups\\pre-v3.35.0-2026-10-29\\` |

**Fato (Marcio, câmera da loja):** o desligamento de 25/10 14:40 foi a
funcionária apertando o botão do computador. O caixa foi aberto na sexta e
ficou aberto até segunda.
**Regra única:** `core/caixa-terminal.js` → `CAIXA_HORAS_ALERTA = 14`,
`horasAberto`, `textoCaixaAberto` (usada pelo painel, PDV e aviso de fechar).
**Fechar com caixa aberto:** `app.js __pedirFechar` consulta `pdv:caixaAtual`
→ `_avisoCaixaAberto` (modal vermelho; botão principal "Fechar o caixa agora"
navega ao PDV com `window.__abrirFechamentoCaixa` → abre o fechamento; não
fecha o sistema). Emergência: rota `app:fecharEmergencia` (motivo ≥ 5,
`auth.autorizarDescontoAdmin`, auditoria `app.fechar_emergencia` + log
FECHAMENTO-EMERGENCIA). Sem caixa aberto: pergunta antiga (`_perguntaFechar`).
**Caixa ≥ 14 h:** faixa vermelha no PDV (`#pdv-caixa-velho`, botão fechar) e
1º alerta "perigo" do painel. **Teste:** `teste-caixa-esquecido.mjs` (13).
Visual do pop-up conferido no Chromium. Botão físico de desligar: só
orientação/hardware (segurar 4 s desliga sem o Windows avisar ninguém).

## v3.34.2 — RESTAURAÇÃO "NÃO PEGAVA" (2026-10-28)

| Campo | Valor |
|---|---|
| Tag | `v3.34.2` |
| Título | v3.34.2 — A restauração de backup passa a valer sempre |
| Asset | `Portable\\resources.neu` — 6.631.328 bytes — sha256 `94d401fc759a7829d7fd5a12ee455a2e05beab179e5a0133337b0b44ad093309` |
| Backup | `backups\\pre-v3.34.2-2026-10-28\\` |

**Relato:** "restaurei o backup de 23/10, atualizei e voltou tudo zerado, tive
que restaurar de novo; o PDV não tem que puxar backup ao abrir".
**Prova (app-2026-10-27.log da loja):** `backup:restaurar` terminou 19:11:37 e
o MESMO processo seguiu (`backup:listarLocais` 19:11:43, outra restauração
19:15:14) — `reiniciarApp` não encerrou o processo; ele ficou com os dados
antigos na memória e a gravação seguinte escreveu por cima do restaurado.
pre-restauracao 19:23 e 19:29 = 1.220.608 bytes (dados de agosto) confirmam
que as restaurações anteriores não tinham ficado. Nenhum `RECUPERACAO` no log
depois de 18:14 → o boot NÃO puxou backup sozinho (só puxa com banco quebrado).
**Correções:** `_restaurarBytes`: `_bancoSubstituido = true` + limpa timer
de gravação ANTES de gravar o backup; muda a geração (`restaurado-<ts>`);
log RESTAURACAO. `_salvarComTrava` recusa se `_bancoSubstituido`
(GRAVACAO-BLOQUEADA) e confere `dados/geracao.txt` contra `_minhaGeracao`
(gravada no boot antes do criarBanco): diferente → PROCESSO-ANTIGO, não grava
e sai. `copiaSeguranca` não roda em processo substituído. `_vigiarBanco` e
reabertura da extensão também travam. `ambiente.reiniciarApp`: se o
restartProcess falhar → avisa e sai; se o processo seguir vivo 4 s → exit e
depois killProcess. **Teste:** `teste-restauracao-gruda.mjs` (13).

## v3.34.1 — RECUPERAÇÃO COM DESCONTO E TAXAS REAIS (2026-10-27)

| Campo | Valor |
|---|---|
| Tag | `v3.34.1` |
| Título | v3.34.1 — Vendas recuperadas com desconto e taxas reais |
| Asset | `Portable\\resources.neu` — 6.626.823 bytes — sha256 `44dfe30bc9906fc7231e86242917b9c81d11d26272af720a6f24e3e2f01fb16b` |

**Pedido:** "não sabemos se teve desconto, se teve taxa — vai ficar esquisito".
`recuperar-vendas.confirmar`: recebido (soma das formas, do extrato) ≤ valor
de tabela; diferença → `desconto` da venda (autorizado "<admin> (recuperação)"),
recebido > tabela recusado, loja sem_desconto exige igual. Formas na tela:
dinheiro, pix, débito, crédito à vista, crédito parcelado (parcelas 2 → taxa
de parcelado). Taxas e repasse de consignado pelo caminho normal do
registrarVenda/relatórios. Teste +6 (recebido 360 de 400: desconto 40,
consignação 360, taxa > 0) → 24.

## v3.34.0 — RECUPERAR VENDAS PELA CONTAGEM · CÓPIAS POR GATILHO (2026-10-27)

| Campo | Valor |
|---|---|
| Tag | `v3.34.0` |
| Título | v3.34.0 — Recuperar vendas pela contagem do estoque · Cópias automáticas a cada 30 min |
| Asset | `Portable\\resources.neu` — 6.624.544 bytes — sha256 `da1209dad88f380141f77fb02f0e83e50bdd3599ef4d6a3dd26a3c362b3a61a5` |
| Backup | `backups\\pre-v3.34.0-2026-10-27\\` |

**Pedido:** recuperar as vendas de 23–25/10 (loja voltou para a cópia de 23/10
13:52) — separadas em evento de 23/10 e evento de 24/10 20h → 25/10 03h12; e
"gatilhos de segurança": cópia de 30 em 30 min com o PDV aberto.
**Recuperação (`core/recuperar-vendas.js`, aba Estoque → 🧯 Recuperar vendas,
só admin):** `posicao` (saldo do local da loja), `previa` (contagem
{variacao: contado}; diferença > 0 = saiu; `lancar` opcional divide entre
eventos; sobras listadas à parte), `confirmar` → caixa próprio
(terminal `RECUPERACAO-<ts>`) + `pdv.registrarVenda` (estoque, consignação,
tudo pelo caminho normal) → datas trocadas para a escolhida (vendas,
consignacoes, movimentos_estoque) e caixa fechado na mesma data; obs
"VENDA RECUPERADA pela contagem de estoque — <descrição>"; pagamentos têm de
fechar com o total. Contagem em `localStorage salg_contagem_recup_<loja>`.
**Cópias:** `ambiente.salvarCopiaAutomatica(bytes, motivo)` →
`backups/salgueiro-auto-<UTC>-<motivo>.db`, conferida, últimas 96.
`servidor.copiaSeguranca(motivo, forcar)`: só se mudou (`_mudouDesdeCopia`),
nunca banco vazio, uma por vez, resumo em `localStorage salg_info_copias`
(tela de Backup não abre o arquivo). Gatilhos: 30 min, ocioso 5 min após a
última gravação, abriu/fechou caixa, recuperação, abertura (20 s), ao fechar.
**Testes:** `teste-recuperar-vendas.mjs` (18, contas à mão: 2 eventos R$ 600 +
R$ 640, estoque final = contagem, relatório por evento separado),
`teste-banco-zerado.mjs` (17, atualizado). Visual da aba e do lançamento
conferido no Chromium.

## v3.33.2 — BANCO DA LOJA AMANHECEU ZERADO (2026-10-27)

| Campo | Valor |
|---|---|
| Tag | `v3.33.2` |
| Título | v3.33.2 — Proteção contra desligamento abrupto: cópia anterior e cópias de hora em hora |
| Asset | `Portable\\resources.neu` — 6.589.402 bytes — sha256 `acaa2a16ee7fd7b9d05ec265f99d2185f35f70d840f9b31f9ec26e8778b47faa` |
| Backup | `backups\\pre-v3.33.2-2026-10-27\\` |

**Fato:** `banco-com-problema-2026-10-27T21-14-03.db` (enviado pelo Marcio) =
2.691.072 bytes, TODOS zero (657 páginas, nenhuma com dado, sem cabeçalho).
Nada recuperável. Retrato de desligamento abrupto do Windows após gravação
(NTFS registra o tamanho, conteúdo não chega ao disco). Hora/causa: confirmar
pelos logs da loja (`APP aberto` sem `fechado` antes = caiu).
Cópias na loja (tela Backup, 27/10): última boa = pré-atualização 23/10 13:52
(2.228 vendas · 140 produtos · 570 clientes). Sem diárias de 24–26/10.
Vendas de 23/10 13:52 a 27/10 PERDIDAS no banco, salvo se houver backup na
nuvem ou Versões Anteriores do Windows (pedido ao Marcio).
**CAUSA PROVADA (diagnóstico da loja, 27/10 20:01, `tools/diagnostico-falha.ps1`):**
Windows (Kernel-Power 41 + EventLog 6008): "o desligamento do sistema que ocorreu
às 14:40:33 do dia 25/10/2026 não era esperado" — QUEDA DE ENERGIA/desligamento
forçado. O PC só voltou a ligar 27/10 15:00. O log `app-2026-10-25.log` também
terminou com 63 bytes zerados (a linha que estava sendo gravada na queda) — mesmo
efeito do banco. Sistema aberto desde 24/10 18:42 (v3.33.0), último registro
25/10 03:19. Mais 4 quedas no mesmo período: 06/10 22:18, 08/10 21:33,
09/10 19:26, 18/10 04:00. **Recomendação: nobreak no computador principal.**
Por que tudo zerado: a gravação troca o arquivo inteiro por um NOVO; na queda o
NTFS já tinha registrado o arquivo novo, mas o conteúdo não chegou ao disco, e
o .old (anterior) era apagado logo depois — agora vira `.anterior` (3.33.2).
Pasta `backups` da loja: NENHUM diário entre 14/10 e 26/10 (limpeza antiga
apagava os diários — 3.33.1), só pré-atualizações.
Pendente: `backup:restaurar` levou 101–312 s na loja (log 27/10) — investigar.
**Por que não havia cópia:** `salvarBackupDiario` só rodava no BOOT; a loja
deixa o sistema aberto por dias. E a limpeza antiga apagava diários (3.33.1).

**Correções:** `_escreverAtomico` confere o .tmp (cabeçalho "SQLite format 3"
+ tamanho, `_conferirCabecalho`) antes de publicar, e o banco anterior vira
`salgueiro.db.anterior` (não é mais apagado). Boot: banco sem tabelas/dados →
log `BANCO-ZERADO` se todo zero → 1ª opção `.anterior` (`lerBancoAnterior`),
depois as cópias por data. `salvarBackupHora` (backups/salgueiro-hora-
AAAA-MM-DDTHH-00-00.db, UTC, só se houve gravação, últimas 48) + diária no
`setInterval` de 1 h (`_copiaLocal`, nunca de banco vazio). Retenção: 30
diários, 48 de hora, 20 outros. Tela Backup: rótulo "⏱️ de hora em hora".
**Teste:** `teste-banco-zerado.mjs` (17): zerado reconhecido, .anterior,
gravação que sai zerada recusada com o bom no lugar, cópia de hora e limpeza.

## v3.33.1 — RECUPERAÇÃO RESTAUROU A CÓPIA DE AGOSTO (2026-10-27)

| Campo | Valor |
|---|---|
| Tag | `v3.33.1` |
| Título | v3.33.1 — Recuperação automática passa a escolher a cópia MAIS NOVA |
| Asset | `Portable\\resources.neu` — 6.583.021 bytes — sha256 `554e72997672bc136ce473bf58591af0f3cd08e7ca4b102857e9b16d7b0f861c` |
| Backup | `backups\\pre-v3.33.1-2026-10-27\\` |

**Print (27/10 18:16, PC da loja via TeamViewer, v3.33.0):** "RECUPERAÇÃO
AUTOMÁTICA — banco incompleto… recuperadas 241 vendas e 66 produtos da cópia
salgueiro-pre-atualizacao-v3.9.0-2026-08-13T16-31-46.db". Painel com 0 vendas.

**CAUSA DA CÓPIA ERRADA (provada em teste):** `listarBackupsLocais` ordenava
por NOME desc: "salgueiro-pre-…" > "salgueiro-2026-…" (letra > dígito) e
"v3.9.0" > "v3.33.0" ('9' > '3') → a de agosto era sempre a "mais nova".
A limpeza de 30 cópias (`salvarBackupDiario`) ordenava por nome asc e apagava
os DIÁRIOS e as pré-atualização v3.1x–v3.3x primeiro. **Possível que as cópias
recentes da loja já tenham sido apagadas** — conferir no PC da loja.
**CAUSA DO "BANCO INCOMPLETO": AINDA NÃO PROVADA** — precisa do arquivo
`banco-com-problema-*.db` e dos logs `%APPDATA%\\SalgueiroGestao\\logs` da loja.
Caminho perigoso achado no código (corrigido, não provado que ocorreu):
`lerBanco` devolvia null em QUALQUER falha de leitura → boot criava banco vazio
e gravava por cima do arquivo bom.

**Correções:** `ambiente.dataDoBackup/ordenarBackups/backupsParaApagar` (data do
nome; diário = meio-dia; carimbado = UTC; fallback mtime); retenção 30 diários +
20 outros, mais velhos primeiro. `lerBanco`: arquivo existe e leitura falha →
6 tentativas e erro `BANCO_ILEGIVEL` → `_iniciar` registra, avisa e FECHA.
Trava de encolhimento no `salvarBytes` (`_salvarComTrava`): gravação < 50% do
último tamanho bom é recusada (`GRAVACAO-RECUSADA` no log), liberada só em
zerar de fábrica e VACUUM. Recuperação registra `RECUPERACAO` no log, pula
`banco-com-problema-*`, e o aviso mostra a data da cópia (≥ 2 dias: "NÃO VENDA").
Tela Backup lista também `banco-com-problema-*`, `pre-restauracao-*`,
`backup-antes-reset-*` da raiz (`RX_COPIA_RAIZ`), restauráveis; data em hora local.
**Teste:** `teste-backups-ordem.mjs` (28): reproduz a ordem antiga (pegava agosto)
e a limpeza antiga (apagava 26 diários), prova a nova, lerBanco com arquivo preso.

## v3.33.0 — RELATÓRIO POR LOJA COMPLETO (2026-10-22)

| Campo | Valor |
|---|---|
| Tag | `v3.33.0` |
| Título | v3.33.0 — Relatório por loja completo: loja, abertura e fechamento, produtos e mais vendidos |
| Asset | `Portable\resources.neu` — 6.574.226 bytes — sha256 `b45463050764d1bab6efcb6abce7417b46c3ca61beedc5e94a8d20390d4495d3` |
| Backup | `backups\pre-v3.33.0-2026-10-22\` |

**Pedido:** aba Por loja era só a tabela de receita por loja. Quer escolher a
loja + período com data e hora de abertura/fechamento e ver o relatório
completo "igual ao outro relatóriozão" (o do Evento): produtos vendidos, peças,
valor e, embaixo, os mais vendidos.

**Ponto único:** a aba Por loja agora É o relatório do Evento —
`abaEvento(corpo, { porLoja: true })` (select `#ev-loja`, rótulos Abertura/
Fechamento, `loja_id` no pedido). `relatorioEvento` já filtrava tudo por
`loja_id` (vendas, itens, pagamentos, consignações, devoluções, trocas pelo
caixa). Opção "📊 Todas — comparativo entre lojas" (value 'comp') chama a
`abaPorLoja` antiga (receitaPorLoja, só datas) dentro do resultado.
**Backend novo em relatorioEvento:** `mais_vendidos` (por PRODUTO, soma das
variações de `por_produto`, ordem peças → valor → nome; fecha com a lista),
`caixas` (com loja: caixas da loja abertos no período —
`aberto_em <= fim AND (fechado_em IS NULL OR fechado_em >= inicio)` — com
quem abriu/fechou, terminal_desc, troco), `loja`, `loja_id`.
**Tela:** seção "🕐 Abertura e fechamento" no topo (só por loja), seção
"🏆 Mais vendidos" nova em _SECOES (vale também na aba Evento, top 20).
Excel: abas "Mais vendidos" e "Abertura e fechamento", linha Loja no Resumo;
arquivo `loja-<nome>-data.xlsx`. Período geral De/até não recarrega a aba.
**Teste:** `teste-relatorio-por-loja.mjs` (27, contas à mão: Camarote sáb 20h →
dom 4h = 3 vendas, 7 peças, R$ 440; venda das 04:30 e da Principal fora;
1º Boné 4 peças R$ 200, 2º Camisa 3 peças R$ 240; caixa 20:05 Ana → 03:40 Bia).
Visual conferido no Chromium com o app.css real.

## v3.32.0 — EXPORTAR SÓ O QUE ESTÁ NA TELA DO ESTOQUE (2026-10-21)

| Campo | Valor |
|---|---|
| Tag | `v3.32.0` |
| Título | v3.32.0 — Exportar e imprimir só o que está na tela do Estoque |
| Asset | `Portable\resources.neu` — 6.565.539 bytes — sha256 `58dc2ffcce7185daf4f36edf424b1fa4fb22336408045e7d40306c93e3b1e3f0` |
| Backup | `backups\pre-v3.32.0-2026-10-21\` |

**Pedido:** Estoque → Movimentar filtrado em "Somente consignados · Fabi Leirosa
Atelier", mas Exportar PDF/Excel saía o estoque inteiro. Quer exportar o
fornecedor, um produto (ex.: camisa de enredo) ou tudo.
(Print confirmou a loja já na v3.31.3.)

**Regra ÚNICA:** `core/filtro-estoque.js` — `filtrarEstoque(lista, {tipo,
fornecedor_id, termo})`, `descreverFiltro`, `filtroAtivo`. Usada pela tela
(`estoque.js aplicarFiltro`, importa de `./backend/core/`) E pelo backend
(`estoque.listarCompleto(db, filtro)` → totais do filtrado + `descricao`,
`filtrado`). Rotas `estoque:listarCompleto` e `estoque:exportarXlsx` aceitam
`{ filtro }`. Fornecedor só vale com tipo 'cons' (igual à tela).
**Tela:** `_filtroTela` no módulo (zerado ao trocar de aba). Com filtro, a
janela de PDF/Excel mostra rádio "Só o que está na tela — <descrição>"
(marcado) / "Estoque todo"; sem filtro, sai tudo direto.
**PDF:** título com a descrição, coluna por loja/almoxarifado (estoques:mapaLocais)
com total no rodapé, folha deitada com 2+ locais. **Excel:** colunas
Fornecedor + uma por local; arquivo `estoque-<filtro>-data.xlsx`.
**Testes:** `teste-exportar-estoque-filtro.mjs` (29, contas à mão: Fabi 4 peças
R$ 750; camisa de enredo 45 peças R$ 3.600; tela = exportação nos 5 filtros).
Visual conferido no Chromium (janela + PDF deitado com colunas por loja).

## v3.31.3 — "no such table: usuarios" DE MADRUGADA: CAUSA PROVADA (2026-10-19)

| Campo | Valor |
|---|---|
| Tag | `v3.31.3` |
| Título | v3.31.3 — Corrigido o travamento de madrugada no computador principal (banco sem tabela usuarios) — aspas no título quebram o gh, NUNCA usar |
| Asset | `Portable\resources.neu` — 6.557.464 bytes — sha256 `c4d742230c4ee387dfb1482762079a643b9fd19dbca0907c1df06b8855498069` |
| Backup | `backups\pre-v3.31.3-2026-10-19\` |

**Relato:** o principal para perto da 1 h; terminal (Camarote, login) mostra
`no such table: usuarios`; só volta reiniciando o PDV no principal.

**CAUSA (reproduzida, não hipótese):** `schema.sql` tinha `PRAGMA journal_mode = WAL`
→ o arquivo do banco ficou com cabeçalho WAL (bytes 18/19 = 2). O sql.js asm tem
**heap FIXO de 16 MB** (sem crescer: `emscripten_resize_heap` → abort "OOM"), e
`db.export()` FECHA e REABRE a conexão a cada gravação. Cada reabertura em WAL
vaza ~128 KB (índice do WAL). Gravação nº ~128 → `Aborted(OOM)` → a conexão fica
sem esquema e TODA consulta responde `no such table: usuarios` até reiniciar.
`radiografar` de backup WAL também vazava (30 backups = 3,9 MB por abertura da
tela de Backup). Bisseção feita comando a comando do schema: o único que vaza é o
PRAGMA WAL. Teste mínimo: WAL quebra na gravação 128; DELETE: 400/1000 gravações
com memória constante. Simulação de noite (3 terminais em polling, 2 vendas/min,
painel, relatórios): antes, 512 KB livres na 1ª hora e quebra; depois, 15,6 MB.
A "hora marcada" = nº de gravações desde a abertura do programa, não o relógio.

**Correção (ponto único, db.js):** `_semWal(bytes)` em `abrirDeBytes` troca o
cabeçalho 2→1 numa CÓPIA antes de abrir (é o que `journal_mode=DELETE` grava; sem
arquivo -wal no MEMFS é seguro) + `PRAGMA journal_mode=DELETE` no `criarBanco` +
schema com `journal_mode = DELETE` (comentário SEM ponto e vírgula).
**Rede de segurança:** `_salvarEmDisco` recusa gravar banco < 8 KB; `processar`
→ `_vigiarBanco`: erro `Aborted(OOM)` ou `no such table: usuarios|config|vendas|
produtos|caixas` grava `BANCO-QUEBRADO` no log e reabre o app sozinho (só se
aberto há > 5 min, uma vez).
**Teste novo:** `teste-banco-sem-wal.mjs` (13): reproduz o defeito antigo em
processo separado (quebra na 128 com a mensagem do print) e prova o novo
(1000 gravações, memória igual, cabeçalho 1, integridade ok, backup WAL lido sem
vazar, trava de banco vazio).
**ARMADILHA para o futuro:** NUNCA `journal_mode=WAL` no sql.js. Qualquer coisa
que gaste memória do heap por gravação derruba o principal depois de horas.
Obs.: o export() reabre sem `foreign_keys=ON` — as FKs só valem até a 1ª
gravação desde sempre; não mexido (mudaria comportamento).

## v3.31.2 — BACKUP SEM TRAVAR O PRINCIPAL · DIAGNÓSTICO MAIS CLARO (2026-10-16)

| Campo | Valor |
|---|---|
| Tag | `v3.31.2` |
| Título | v3.31.2 — Tela de Backup sem travar o principal · Diagnóstico mais claro |
| Asset | `Portable\resources.neu` — 6.553.772 bytes — sha256 `d679da63d8ced04b7ad2921697c0b61d744b463f91cb60ee0360f7044484e034` |
| Backup | `backups\pre-v3.31.2-2026-10-16\` |

**Print do Diagnóstico (16/10, PC principal):** `SISTEMA-LENTO local backup:listarLocais 11555ms`
e o terminal T-2D55493E com LENTO em `mensagens:resumo` e `rede:ping` (5–7 s) SEM
nenhum LENTO correspondente no principal; nada caiu, nenhum SEM-RESPOSTA.
**Leitura:** a demora do terminal estava fora do principal (rede/Wi-Fi ou aba do
navegador em segundo plano — o Chrome atrasa timers de aba escondida).

**Correções:**
- `servidor.js` `backup:listarLocais`: radiografia de cada backup guardada em
  `localStorage 'salg_radiografia_backups'` (chave = nome, assinatura `tamanho|quando`);
  só backup novo/alterado é aberto. O banco atual continua sendo radiografado sempre.
- `app.js` `chamar()`: LENTO só é gravado se a aba estava visível no início E no fim.
- `configuracoes.js` `painelDiagnostico`: cada linha TERMINAL com LENTO/SEM-RESPOSTA/
  PRAZO-ESGOTADO ganha nota (↳) cruzando com o log da rede do principal (mesmo canal,
  −90 s a +2 s do horário em que o principal recebeu o aviso): não chegou → rede;
  principal rápido → rede/navegador; principal lento → estava ocupado.

**Build:** o `.neu` agora sai de `~/empacotar.mjs` na VM (asar igual ao @electron/asar,
com integrity; ignora `.fuse_hidden*`, `tools/` só arquivos do 1º nível sem `.log`).
Conferido por `~/conferir-asar.mjs`: 75 arquivos, 0 diferentes do disco. O build
3.31.1 tinha 2 `.fuse_hidden` lixo dentro — sumiram.
**Testes:** `RAIZ=~/salg node testes/teste-*.mjs` (caminho SEM espaço). Falhas
pré-existentes iguais: consignado-rel 6, origem-vendas 4; catalogo/tela-catalogo/
dom-aviso-custo/estoque-grade não rodam (fn.mjs ausente / URL com espaço).

## v3.31.1 — CADA COMPUTADOR COM O SEU CAIXA (2026-10-14)

| Campo | Valor |
|---|---|
| Tag | `v3.31.1` |
| Título | v3.31.1 — Cada computador com o seu caixa: o PDV não troca mais de loja sozinho |
| Asset | `Portable\resources.neu` — 6.550.431 bytes — sha256 `b6af0dc719ce89b3a80a7ab920462c836f98ed1137664316befcbe325708a7d5` |
| Backup | `backups\pre-v3.31.1-2026-10-14\` |

**Relato:** "o PDV está trocando de loja sozinho; a venda sai na loja errada".
**Causa:** havia UM caixa aberto para o sistema inteiro — toda consulta era
`caixas WHERE fechado_em IS NULL ORDER BY id DESC LIMIT 1` (em pdv.js, trocas.js ×2,
devolucoes.js, crediario.js, importar-vendas.js, dashboard.js). O principal e o
navegador do Camarote usavam o MESMO caixa: um trocava a loja (`pdv:trocarLoja`
faz UPDATE no caixa) e o outro passava a vender nela; abrir/fechar também era dos dois.

**Correção na regra (ponto único):** `core/caixa-terminal.js` — `caixaDoTerminal(db, terminal)`.
`caixas.terminal` + `terminal_desc` (schema + migração). O aparelho se identifica
com `localStorage salg_terminal_id` ('PC-…' programa, 'T-…' navegador) e
**app.js injeta `_terminal` em TODO pedido** (`_comTerminal`, local e rede).
`rede.js` marca `_rede`/`_ip` do lado do servidor. Abrir caixa: um por terminal.
Caixa sem dono (aberto antes da 3.31.1) não é usado por ninguém sozinho: a tela
de abertura lista "Caixas abertos em outros computadores" → **Assumir neste
computador** (`pdv:assumirCaixa`, auditado). **REGRA: a consulta "último caixa
aberto de qualquer um" NUNCA MAIS** — grep `fechado_em IS NULL` só pode achar
caixa-terminal.js e o assumir.
Testes: `__SALG_TERMINAL_TESTE='TESTE'` no harness (caixa inserido à mão vira do
TESTE). Novo `teste-caixa-por-terminal.mjs` (22): o cenário exato do relato.

## v3.31.0 — REDE SEM FILA · DIAGNÓSTICO DE TRAVAMENTOS · FRETE (2026-10-14)

| Campo | Valor |
|---|---|
| Tag | `v3.31.0` |
| Título | v3.31.0 — Rede sem fila · Diagnóstico de travamentos · Frete nas vendas com entrega |
| Asset | `Portable\resources.neu` — 6.539.728 bytes — sha256 `5f4ce1b98d5786ee1480285eb22542cad4f792138a924e81c01bd9fec19e1cf6` |
| Backup | `backups\pre-v3.31.0-2026-10-14\` (inclui o servidor-rede antigo e o novo, e `teste-rede-windows\` com o mock de teste) |

### Relato: a loja Camarote (navegador) travou de novo

**Causa achada no código (provada em teste):** o servidor de rede (`extensions/rede/servidor-rede.ps1`,
embutido em `servidor-rede-embutido.js`) atendia **um terminal por vez**:
lia o pedido com espera de até 5 s, mandava ao sistema e **ficava parado** até 20 s
esperando a resposta; e a **impressão silenciosa** (Edge 12 s + SumatraPDF 12 s,
download sem prazo se faltar o Sumatra) rodava **dentro do mesmo laço**. Cupom ou
etiqueta impresso no principal = todos os terminais congelados.
Teste com o antigo × novo (mock do Neutralino em Node, pwsh 7 no Linux E Windows
PowerShell 5.1 real no PC do Marcio):

| Caso | Antigo | Novo |
|---|---|---|
| conexão ociosa + pedido | 5.100 ms | 242–346 ms |
| 3 pedidos durante um de 8 s | 7.750 ms | 24–39 ms |
| pedido durante impressão de 6 s | esperava | 20–55 ms |

**Novo servidor:** conexões numa lista lidas só quando chega dado; pedido pendente
guardado por `reqId` e respondido quando a resposta chega (vários ao mesmo tempo);
30 s sem resposta → 504 com mensagem clara; impressão num **runspace** separado
(`$codigoImpressao`, `Verificar-Impressoes`, prazo 60 s); corpo do pedido vai em
TEXTO para o app (`v=2`, app faz o JSON.parse) e a resposta volta em TEXTO
(`json`) — o PowerShell não remonta JSON (custava segundos em relatório grande).
`core/rede.js` aceita os dois formatos (o antigo ainda roda no 1º boot após atualizar).
**O app reabre UMA vez** depois da atualização quando a rede está ligada
(`app:garantirExtensao` → `garantirExtensaoRede` devolve `mudou`; trava por
`localStorage salg_ps1_reabriu_<versão>`), porque o Neutralino inicia a extensão
antes do JS gravar o .ps1 novo.
**Fonte do .ps1:** `extensions/rede/servidor-rede.ps1` → `node tools/gerar-rede-embutida.js`
(NUNCA editar o embutido à mão). Gancho de teste `teste_espera_ms` no runspace.

**Log (pedido do Marcio):** `%APPDATA%\SalgueiroGestao\logs\rede-AAAA-MM-DD.log`
(extensão: cada pedido IP/canal/ms, LENTO ≥3 s, SEM-RESPOSTA, VIVO a cada 5 min,
IMPRESSAO, SERVIDOR/EXTENSAO) e `app-AAAA-MM-DD.log` (app: aberto/fechado,
SISTEMA-LENTO ≥2 s terminal / ≥3 s local, BACKUP-NUVEM, TERMINAL = eventos que o
navegador guardou offline e mandou ao voltar). 30 dias. Tela: Configurações → Rede
→ 🩺 Diagnóstico (cartões, terminais com "maior silêncio", linha do tempo, salvar).
**Terminal:** prazo 35 s por pedido, faixa vermelha "Sem resposta desde HH:MM",
`rede:ping` a cada 30 s, eventos em `localStorage salg_diag_eventos` → `rede:logTerminal`.

**Próximo passo com o Camarote:** depois de atualizar o computador PRINCIPAL, no
próximo travamento abrir o Diagnóstico daquele dia. Buraco nos `rede:ping` do IP
do Camarote sem nada no principal = rede/internet; SISTEMA-LENTO/BACKUP-NUVEM na
mesma hora = principal ocupado; "SISTEMA CAIU" = principal reiniciou/caiu.

### Frete (loja WhatsApp)
`lojas.usa_frete`, `vendas.frete` + `vendas.frete_tipo` (schema + migração).
Regra única `core/frete.js` (FRETE_TIPOS, `freteDoPeriodo`). Frete SOMA no
`vendas.total` (gaveta/formas batem sozinhas) e aparece separado: cupom, caixa,
relatório de vendas (cartão + tipos), painel. **Fora do lucro** (dashboard) e
**fora de rateio de peça**: `RECEBIDO_PRODUTOS` em vendas-sql.js (3 rateios do
relatório), fator do evento, `trocas.js` e `devolucoes.js` descontam o frete.
Servidor recusa: loja com entrega sem tipo; retirada com valor; frete em loja sem
entrega. Pontos não contam frete. Importação de planilha NÃO tem frete (insere direto).
**ARMADILHA repetida:** `vendasPeriodo` monta o `resumo` do retorno campo a campo —
campo novo some se não for posto lá (aconteceu com o frete; o teste pegou).
**ARMADILHA:** comentário com `;` dentro de CREATE TABLE no schema.sql quebra o
`split(';')` do db.js e do harness — a tabela inteira some. Nunca `;` em comentário.

Testes novos: `teste-frete.mjs` (29), `teste-loja-sem-desconto.mjs` (25, v3.30.0).

## 0.0000 v3.30.1 — FECHAR PERGUNTA ANTES · SALVAMENTO FINAL VOLTOU (2026-10-07)

| Campo | Valor |
|---|---|
| Tag | `v3.30.1` |
| Título | v3.30.1 — O sistema não fecha mais sem perguntar |
| Asset | `Portable\resources.neu` — 6.489.909 bytes — sha256 `721a9c5d0d9e4302b6eb874ef5abe43d1206b0d7c50adb1037754a33b5dcd5f4` |
| Backup | `backups\pre-v3.30.1-2026-10-07\` (+ `teste-fechar\`, app mínimo usado na prova) |

**Relato:** "o sistema fechou sozinho". Nenhum código fecha sozinho (saídas: X/Alt+F4,
"Baixar e instalar", restaurar backup). Windows do Marcio sem crash em 14 dias.
Causa provável: **Alt+F4** (F4 = cliente no PDV) fechando sem perguntar.

**Bug real achado:** `exitProcessOnClose: true` (desde v3.25.9) mata o processo
ANTES do evento `windowClose` → o gancho de `index.html` (salvar e sair) era código
morto. **PROVADO no Windows dele** com o próprio `Salgueiro Gestao.exe` (Neutralino
6.3) e um app mínimo: `true` → fecha, 0 eventos; `false` → evento chega, janela fica.

**Correção:** `exitProcessOnClose: false`; `index.html` → `window.__pedirFechar()`
(app.js: modal "Fechar o Salgueiro Gestão?", foco em "Continuar trabalhando", aviso
com nº de peças via `window.__vendaEmAndamento` do pdv.js; sem login → fecha direto;
X de novo reaproveita a mesma pergunta) → `__fecharComSalvamento` (salvarAgora +
exit, com saída forçada em 4 s). Se a tela não subiu, X fecha direto — o X NUNCA
pode ficar sem funcionar. Atualizador e restauração continuam com `app.exit`
direto (não passam pela pergunta). Corrigido também: o comentário da largura dos
modais tinha ficado em cima do helper do troco (v3.30.0).

## 0.000 v3.30.0 — TROCO EM DINHEIRO · MAIS VENDIDOS · LOJA SEM DESCONTO (2026-10-07)

| Campo | Valor |
|---|---|
| Tag | `v3.30.0` |
| Título | v3.30.0 — Troco em dinheiro · Mais vendidos por loja · Loja sem desconto |
| Asset | `Portable\resources.neu` — 6.485.691 bytes — sha256 `087fc5dadb0eff00ee5d39c9df267fa5f5bb923bef4b1ad41e8c8589fcd52f97` |
| Backup | `backups\pre-v3.30.0-2026-10-07\` |

**1. Troco (regra única em `app.js`: `trocoDinheiro()` + `campoTroco()`).** Usado em
4 lugares: PDV (por linha de dinheiro), troca rápida, troca pela venda, receber
crediário. "Cliente deu" obrigatório só em dinheiro. No PDV vai para o servidor
`valor = max(valor, cliente deu)` → o core já calculava `troco = pago − total` e
grava em `venda_pagamentos.troco`; gaveta = valor − troco; cupom mostra Troco.
Troca/crediário: troco só na tela (o valor enviado continua o da diferença).
Rodapé do pagamento virou `rodape()` — digitar o "Cliente deu" não redesenha as
linhas (cursor). Conferido em tela renderizada (Chromium) com app.css.

**2. Mais vendidos** — `relatorios.maisVendidos(db,{de,ate,loja_id})`, rota
`relatorios:maisVendidos` (relatorios.ver). Produto × loja, líquido de devolução
(loja da venda de origem), só `status='concluida'`. Aba `🏆 Mais vendidos` com
seletor Todas as lojas (colunas por loja) / uma loja; CSV.

**3. Loja sem desconto** — `lojas.sem_desconto` (schema + migração db.js).
Trava no SERVIDOR (`core/pdv.js registrarVenda`): recusa desconto geral, por item
e `pontos_resgatar`. `caixaAtual` devolve `loja_sem_desconto`; `trocarLoja` devolve
`sem_desconto`. Tela: `podeDescontar()` substitui `pode('pdv.desconto')` no PDV;
sem à vista, sem categoria, sem pontos; etiqueta "🚫 sem desconto"; trocar de loja
redesenha o PDV mantendo carrinho (`telaVenda(alvo, caixa, true)`). Config → Lojas:
caixa "Esta loja não dá desconto". **Cortesia NÃO foi bloqueada** (é brinde
autorizado, não desconto) — confirmar com o Marcio se precisar.

Teste novo `testes/teste-loja-sem-desconto.mjs` — 25 asserções (contas à mão).
Falhas antigas inalteradas: consignado-rel 6, origem-vendas 4.

## 0.00 v3.29.1 — IMPRIMIR BALANÇO DAVA FOLHA EM BRANCO (2026-09-30)

| Campo | Valor |
|---|---|
| Tag | `v3.29.1` |
| Título | v3.29.1 — Imprimir balanço sem folha em branco · documentos em A4 |
| Asset | `Portable\resources.neu` — 6.463.521 bytes — sha256 `0d767d3457575c27790ae4d8cbdb7b7af72ca84aba5114a4adac39704a95a727` |
| Backup | `backups\pre-v3.29.1-2026-09-30\` |

**Causa:** o botão fazia `window.print()` da TELA, e o `app.css` (@media print)
esconde `body > #app` inteiro → folha em branco. Além disso o `@page{size:80mm auto}`
global (do cupom) fazia relatório, ranking e romaneio saírem numa tira de 80 mm.

**Correção no ponto comum:** `imprimirFolhaA4(area)` em `impressao.js` — põe o
documento numa área própria, esconde o resto, injeta `@page A4` por ÚLTIMO no head
(vence o 80 mm do cupom) e limpa no `afterprint`. Balanço, relatório, ranking e
romaneio usam ela. **Regra: documento NUNCA chama `window.print()` direto** — só
cupom (pdv.js/configuracoes.js) faz isso. Balanço impresso = lista filtrada da tela,
com coluna "Contado" e assinatura. Conferido gerando PDF no Chromium: antes 1 folha
vazia (Letter), depois A4 com o conteúdo.

## 0.0 v3.29.0 — RODINHA NÃO MEXE EM NÚMERO · ESTOQUE POR LOJA NO PRODUTO (2026-09-30)

| Campo | Valor |
|---|---|
| Tag | `v3.29.0` |
| Título | v3.29.0 — Rodinha do mouse não mexe em número · Estoque por loja no produto |
| Asset | `Portable\resources.neu` — 6.456.384 bytes — sha256 `106d8459cc87e679e8958f2520158a0fcaac859111c62047d349913d94e29514` |
| Backup | `backups\pre-v3.29.0-2026-09-30\` (app.js, app.css, core/produtos.js, resources.neu da 3.28.0) |

**1. Rodinha do mouse (URGENTE — gerava diferença de estoque).** Corrigido NO PONTO
COMUM, não tela por tela: um único `wheel` em `document` (captura, passivo) no topo
do `app.js` — se o cursor está num `input[type=number]` com foco, o campo perde o
foco e a página rola; o número não muda. Vale para os 50 campos de número de 10
telas e para os que nascem depois (modais, grades) e para o terminal via navegador
(mesmo `index.html`/`app.js`). `app.css`: setinhas escondidas em todo
`input[type=number]`. **Não existe `wheel` em nenhum outro lugar do código** —
se alguém criar, olhe este primeiro.

**2. Estoque por loja no produto** (`formProduto` em `app.js` + `salvarProduto` em
`core/produtos.js`). Admin vê uma coluna por estoque ativo + Total; digita quanto
deve FICAR em cada local. Payload: `variacoes[].saldos = {estoque_id: qtd}`. O core:
par descida/subida → TRANSFERÊNCIA (romaneio em `transferencias`, kardex
`transferencia` −/+); sobra subindo → ENTRADA (vai para a etiqueta); sobra
descendo → SAÍDA. Total = soma dos locais (mesma regra da zeragem). Negativo
recusado; não-admin mandando `saldos` é recusado no servidor. Não-admin continua
no caminho antigo (estoque inicial → almoxarifado). Teste novo
`testes/teste-produto-locais.mjs` (30 asserções, contas à mão nos comentários);
`teste-estoque-grade` 32 OK (roda só com o caminho decodificado — espaço no nome
da pasta).

## 0.1 v3.28.0 — TROCA NÃO É VENDA, NA ESTRUTURA (2026-09-25) — pedido de publicação gravado

| Campo | Valor |
|---|---|
| Tag | `v3.28.0` |
| Título | v3.28.0 — Troca não é venda, de uma vez por todas |
| Asset | `Portable\resources.neu` — 6.443.284 bytes — sha256 `bcf9a6c6160f2235695be60a33e66b409c964602e5cd2349c6dbc6a25d7cbc02` |

### Por que mudou a ESTRUTURA e não só mais uma consulta

Da v3.27.0 à v3.27.5 eu corrigi a troca consulta por consulta — caixa, relatório,
painel — e cada entrega o Marcio achava mais uma tela contando troca como venda
(a última: Relatório de Evento, "1 venda de R$ 180"). A varredura mostrou **52
consultas** que filtram `status='concluida'`. Remendar cada uma não termina nunca.

**Correção na raiz:** a troca é gravada com `vendas.status = 'troca'`. Toda
consulta que filtra `'concluida'` passa a ignorá-la SOZINHA — inclusive as futuras.
Quem precisa da troca pede `status='troca'` explicitamente.

### O que isso exigiu

| Onde | O quê |
|---|---|
| `db.js` | **Reconstrói `vendas`** para o CHECK aceitar `'troca'` (SQLite não altera CHECK). Definição nova sai da definição VIVA do banco (preserva colunas de migrações antigas). Confere contagem, soma de `total` e maior id antes do DROP; qualquer diferença → ROLLBACK. Converte trocas antigas (`tipo_venda='troca'` ou pelo texto da obs). **Testado numa cópia real** (`backups\salgueiro-backup-2026-09-01...db`): 723 vendas / R$ 104.423,99 / 1.027 itens / 728 pagamentos idênticos; FK e integrity_check ok; próximo id 724. |
| `db.js` + `schema.sql` | `devolucoes.troca_venda_id` e `devolucoes.excedente` — o troco da troca não era guardado em lugar nenhum. Trocas antigas preenchidas pelo texto da obs. |
| `trocas.js` | Grava `status='troca'`; aceita trocar/devolver peça que saiu numa troca (cadeia); grava `troca_venda_id` e `excedente`. |
| `devolucoes.js`, `pdv.js` (core e tela) | Aceitam `'troca'` onde exigiam `'concluida'` (devolver, trocar, reimprimir cupom). Etiqueta "troca" nas listas. |
| `vendas-sql.js` | `trocasDoPeriodo(db, onde, params)` → `{qtd, credito, recebido, devolvido, saldo}`. **Única** conta da troca — caixa, painel, relatório de vendas usam ela. |
| 10 consultas de devolução | Ignoram `devolucoes.tipo='troca'` na conta de DINHEIRO (a venda de origem não é desfeita pela troca — o dinheiro virou crédito). As que controlam o que AINDA PODE ser devolvido ficaram como estavam. |
| `relatorios.js` (Evento) | Cartão Trocas, seção "Trocas do período", fechamento em linhas separadas, formas de pagamento com linha própria da troca. |

### ARMADILHA que o teste pegou e eu tinha criado

Com a troca fora de `'concluida'`, o dinheiro pago a mais na troca SUMIU da conta
da gaveta (`resumoCaixa.porForma`) e do Financeiro. **Dinheiro de troca é dinheiro
na gaveta.** Consultas de FORMA DE PAGAMENTO usam `status IN ('concluida','troca')`.
Regra: *contagem e faturamento de venda* → só `'concluida'`; *dinheiro que entrou* →
`'concluida'` e `'troca'`.

### Verificação

`teste-troca-caixa.mjs` reescrito — 55 asserções, cada número com a conta à mão ao
lado. Caso exato do Marcio (80 volta, paga 100, leva 180) em evento, caixa,
relatório e painel; um dia com as 4 formas de troca no mesmo caixa, total recebido
510 = dinheiro que entrou; e a conversão de uma troca gravada no formato antigo.

---

## 1.0 PUBLICAÇÃO AUTOMÁTICA — ligada em 2026-09-25

Decisão do Marcio: *"Eu não aguento mais subir coisa pro GitHub."* → tudo automático,
inclusive a Release. Regra 3 do `REGRAS-CRITICAS.md` reescrita.

- `tools\auto-commit.ps1` virou o **vigia de publicação** (ASCII puro, CRLF, sintaxe
  conferida com o parser do PowerShell 7). Olha `tools\publicar\pedido.json` a cada
  30 s e publica. Testado com git/gh falsos em 5 casos: publica certo; para ANTES de
  enviar se o `.neu` mudou, se a versão já existe ou se o GitHub recusa; nunca fica
  em loop. Vigia antigo guardado em `backups\pre-v3.27.5-2026-09-25\`.
- **Por que o vigia antigo nunca fez UM commit** (zero, de 16/09 a 25/09): o
  `$script:ultima` dentro do `-Action` do `Register-ObjectEvent` roda em escopo
  próprio; o laço principal nunca via a marca. O novo não usa evento.
- **Ativa no próximo login do Windows.** O processo antigo continua na memória até lá
  (inofensivo — nunca fez nada). Prova de vida: `tools\publicar\vigia-vivo.txt`.
- **`main` divergia do GitHub** — o repositório do site nasceu separado, só com um
  README. Unido com `merge -s ours --allow-unrelated-histories` (nenhum arquivo local
  mudou; README do site trazido). O push agora é direto, sem rebase. **NUNCA MAIS
  `git pull --rebase` neste projeto** — foi ele que apagou os 97 arquivos em 16/09.
- A pausa `tools\.pausar-autocommit` que eu esqueci ligada em 24/09 foi removida.

## 1.1 v3.27.5 — pronta no disco, PEDIDO DE PUBLICAÇÃO GRAVADO (2026-09-25)

| Campo | Valor |
|---|---|
| Tag | `v3.27.5` |
| Título | v3.27.5 — Lucro bruto da troca com a conta certa |
| Asset | `Portable\resources.neu` — 6.415.416 bytes — sha256 `5c37a8f5d020af3e7d302a430f073d75f3b07f17f658b8607bc2a6f8c004008f` |
| Notas | `release-notes.md` na raiz |

**Reprovação:** painel com LUCRO BRUTO −R$ 90,00. Na v3.27.4 tirei a troca da
RECEITA e esqueci do CUSTO: a peça que saiu na troca seguia dentro do CMV.
Zero de venda − 90 de custo = −90. **Meia correção é pior que nenhuma.**

**A conta certa da troca** (`dashboard.js`):

    custo líquido da troca = custo da peça que SAIU − custo da que VOLTOU
    lucro da troca         = diferença recebida − custo líquido
    lucro bruto do mês     = (receita de vendas − CMV de vendas) + lucro das trocas

A peça devolvida volta à prateleira, então o custo dela não é perda. E o CMV das
vendas passou a excluir `tipo_venda='troca'`; `mesDevol.custo_dev` passou a
excluir `devolucoes.tipo='troca'`, senão o custo da peça devolvida era abatido
duas vezes. `top_produtos` também ganhou `NAO_TROCA`.

**Conferência à mão do caso limpo** (está no teste, como comentário):
camisa 80 (custo 30) → camisa 250 (custo 90), cliente paga 170.
Entrou 80 + 170 = 250; saiu peça de custo 90; **lucro = 160** (50 da venda +
110 da troca). O sistema dá 160.

**ARMADILHA: eu escrevi a asserção errada antes de conferir a conta.** Esperava
110 e o sistema deu 160 — eu tinha esquecido o lucro da venda de origem. Quase
"consertei" código que estava certo. **Fazer a conta à mão ANTES de escrever a
asserção, e deixar a conta escrita no teste.**

**Verificação:** `teste-troca-caixa.mjs` — 61 asserções (caixa, relatório,
painel, lucro bruto e mais vendidos).

**Falhas pré-existentes da suíte**, iguais antes e depois: `teste-consignado-rel`
(26 OK / 6) e `teste-origem-vendas` (25 OK / 4).

---

## 1.1b v3.27.4 — histórico (2026-09-25)

**Dados da release (quem publica é o Marcio):**

| Campo | Valor |
|---|---|
| Tag | `v3.27.4` |
| Título | v3.27.4 — Troca não é venda, em toda tela |
| Asset | `Portable\resources.neu` — sha256 `8ea576470ba4b77e195f7b73d7df2bc3486e59a412fce934b44327a5eb9db5e7` |
| Notas | `release-notes.md` na raiz |

### A REGRA, nas palavras do Marcio

> "troca não é venda"
> "se eu troco um produto de 80,00 por um de 250, entrou apenas 170"
> "a diferença tem que entrar como diferença de uma troca e não como uma venda"
> "ele pode até entrar no total no final, porque como é a mais é um lucro — mas
>  tem que entrar como troca"

Traduzido para o sistema, e vale em TODA tela:

1. **Contagem** — a troca NÃO conta como venda. Fora de "1 venda(s)", do ticket
   médio e de qualquer número de vendas.
2. **Dinheiro** — da troca entra só a DIFERENÇA, nunca o valor cheio da peça.
3. **Apresentação** — a diferença aparece em LINHA PRÓPRIA, identificada como
   troca, e só então soma no total geral. Nunca embutida em "vendas".

### Onde isso mora agora: `core/vendas-sql.js` (NOVO)

`NAO_TROCA(alias)` → filtro para contagem · `RECEBIDO(alias)` → dinheiro líquido
de devolução · `RECEBIDO_BRUTO(alias)` → dinheiro sem descontar devolução (painel,
que mostra devolvido em linha separada).

Usado por `pdv.js` (resumoCaixa), `relatorios.js`, `dashboard.js` e `financeiro.js`.
**NUNCA escrever `SUM(v.total)` ou `COUNT(*) FROM vendas` solto numa consulta nova.**

### Campos novos

| Onde | Campos |
|---|---|
| `resumoCaixa` | `trocas {qtd, credito, recebido}` · `total_vendas` (só venda) · `total_recebido` |
| `vendasPeriodo` | `resumo.trocas` · `resumo.qtd_trocas` · `resumo.total_geral` |
| `dashboard.resumo` | `hoje.trocas` · `mes.trocas` |

**ARMADILHA que custou uma rodada:** os três módulos REMONTAM o objeto de saída
escolhendo campo a campo (`return { resumo: { qtd, total, ticket, origem } }`).
Acrescentar coluna na query não basta — tem de acrescentar no `return` também,
senão o campo some sem erro nenhum.

### O erro que se repetiu 4 VEZES nesta semana

Estoque → largura de janela → faturamento → painel. Sempre o mesmo: **corrigi o
lugar reclamado em vez da regra.** A pergunta obrigatória antes de fechar
qualquer correção: **"isto é regra do sistema? quem mais faz essa mesma conta ou
tem esse mesmo comportamento?"** — e `grep` no projeto inteiro. Se for regra, ela
vai para um ponto comum (`modal()`, `app.css`, `vendas-sql.js`), nunca para a
tela apontada.

**Verificação:** `teste-troca-caixa.mjs` com 50 asserções — caixa, relatório e
painel, incluindo 80→250 (vendas 80 · troca 170 · total 250), troca de valor
igual (nada muda) e troca com excedente (sai por sangria).

**Falhas pré-existentes da suíte**, conferidas iguais antes e depois:
`teste-consignado-rel` (26 OK / 6) e `teste-origem-vendas` (25 OK / 4).

---

## 1.1b v3.27.3 — histórico (2026-09-25)

**Dados da release (quem publica é o Marcio):**

| Campo | Valor |
|---|---|
| Tag | `v3.27.3` |
| Título | v3.27.3 — Faturamento da troca corrigido nos relatórios |
| Asset | `Portable\resources.neu` — sha256 `cf18c431c487045a6f56443286066ed4879f69c12f7b7776bcdbb06864f14698` |
| Notas | `release-notes.md` na raiz |

**Reprovação:** troca de 80 por 250 mostrava FATURAMENTO R$ 250,00 em Relatórios → Vendas.
Na v3.27.0 eu corrigi a troca **só no `resumoCaixa`**. O relatório tem a própria conta de
faturamento e continuou somando `vendas.total` sem separar troca.

**Correção:** `relatorios.js` ganhou `_recebido`, expressão SQL única no topo do arquivo:

```
CASE WHEN tipo_venda='troca'
     THEN soma dos venda_pagamentos com forma <> 'troca'
     ELSE v.total - devolvido END
```

Aplicada em TODAS as 11 consultas que falavam em faturamento (resumo, por dia, por
vendedor, evento, por hora, gasto por cliente) e nos 3 rateios por item
(`CAST(v.total AS REAL)/v.subtotal` → `CAST((_recebido) AS REAL)/v.subtotal`), que é o
que faz os cartões Salgueiro × consignado somarem o faturamento.

**NÃO recalcular `v.total - devolvido` solto numa consulta nova** — usar `_recebido`.
É por aí que o furo volta.

**Este é o MESMO erro pela terceira vez na mesma semana** (estoque, largura de janela,
faturamento): corrigi o lugar reclamado em vez da regra. Antes de fechar qualquer
correção, perguntar: **quem mais faz essa mesma conta / tem esse mesmo comportamento?**
e procurar no projeto inteiro (`grep`), não só na tela apontada.

**Verificação:** `teste-troca-caixa.mjs` subiu para 36 asserções — as 5 novas batem o
faturamento do relatório, por dia, por vendedor e a soma dos cartões de origem, com o
caso 80→250 valendo 170 (com o furo daria 580).

**Falhas pré-existentes da suíte** conferidas iguais antes e depois: `teste-consignado-rel`
(26 OK / 6) e `teste-origem-vendas` (25 OK / 4).

---

## 1.1b v3.27.2 — histórico (2026-09-25)

**Dados da release (quem publica é o Marcio):**

| Campo | Valor |
|---|---|
| Tag | `v3.27.2` |
| Título | v3.27.2 — Nenhuma janela rola tendo espaço na tela |
| Asset | `Portable\resources.neu` — sha256 `2a3f9a7fd1074b4c3bb8dea97b749f2795807904631f2be95fa240ae614204f2` |
| Notas | `release-notes.md` na raiz |

**Reprovação da v3.27.1:** *"vc não fez o procedimento em todas as janelas como eu pedi"*.
Eu tinha corrigido a largura **dentro da tela de estoque**, tratando como defeito de uma
janela o que era uma REGRA do sistema. A Troca rápida continuava estreita e com rolagem.

**Correção:** `app.js` ganhou `ajustarLarguraModal(m)`, chamada dentro do próprio
`modal()` — o ponto por onde TODA janela do sistema passa. Ela mede o corpo e os
`.tab-scroll` internos; se houver estouro lateral, alarga a janela até caber, com teto
de 90% da largura da tela e `max-width:90vw`. Janela pequena não cresce.
Exportada também, porque tela que monta grade DEPOIS de a janela abrir
(`estoque.js:formMovimentoProduto`) precisa remedir ao fim da montagem.

**LIÇÃO — vale para toda reprovação de layout:** quando o Marcio aponta um defeito de
interface, a pergunta não é "onde conserto isso" e sim **"esse defeito é regra do
sistema?"**. Se for, a correção vai para o ponto comum (`modal()`, `app.css`), nunca
para a tela reclamada. Corrigir só a tela apontada é reprovação garantida na seguinte.

---

## 1.1b v3.27.1 — histórico (2026-09-25)

**Dados da release (quem publica é o Marcio):**

| Campo | Valor |
|---|---|
| Tag | `v3.27.1` |
| Título | v3.27.1 — Consignado barrado na tela e janela de estoque no tamanho certo |
| Asset | `Portable\resources.neu` — sha256 `78f6b2b5dfc09522e9b3829ddd88565fb844c9a8863976e00fd149afc6dea517` |
| Notas | `release-notes.md` na raiz |

Conferido no GitHub antes de escolher o número: `v3.27.0` **está publicada** (o Marcio já
estava rodando ela), então rebuild exigia número novo. `v3.27.1` estava livre.

**Duas reprovações da v3.27.0, corrigidas aqui:**

| Reprovação | Correção |
|---|---|
| "pedi para retirar a possibilidade de venda de consignado a preço de custo" — a v3.27.0 só recusava no servidor, na hora de fechar a venda. O operador montava o carrinho inteiro para descobrir no fim. | `pdv.js`: o item do carrinho passou a carregar `consignado` (já vinha de `estoque:buscar`). Com o modo custo ligado a peça consignada não entra; com ela no carrinho o modo custo não liga. A trava do servidor continua. |
| Janela de Entrada/Saída/Ajuste abria estreita e com rolagem lateral tendo espaço sobrando. | `estoque.js`: a conta era `260 + 104×lojas`, que dava MENOS que os 640px padrão do modal. Agora `300 + 130×lojas`, limitado a 90% da janela e nunca menor que 640. |

**Regra de layout (Marcio, 25/09/2026):** janela não usa barra de rolagem tendo espaço na
tela. Antes de fixar largura de modal, conferir se o conteúdo cabe — 80–90% da janela é o
teto natural, não os 640px padrão.

---

## 1.1b v3.27.0 — publicada em 2026-09-24

**Dados da release (quem publica é o Marcio):**

| Campo | Valor |
|---|---|
| Tag | `v3.27.0` |
| Título | v3.27.0 — Troca certa no caixa, estoque de todas as lojas numa tela só |
| Asset | `Portable\resources.neu` — sha256 `b08fdacfb63771e0f82dd726c1f1fa784bde644c6f9bd1bf99edb54660441cbd` |
| Notas | `release-notes.md` na raiz |

Conferido antes de empacotar: a maior tag publicada era `v3.26.5`; `v3.27.0` está livre.

**O que entrou:**

| Área | Mudança |
|---|---|
| `core/trocas.js` | A venda gerada pela troca nasce com `tipo_venda='troca'`, nas duas vias (com e sem venda de origem). É a marca que separa troca de venda daqui para a frente. |
| `core/pdv.js` (`resumoCaixa`) | Total do caixa = vendas normais **+ só a diferença recebida nas trocas**. A forma `troca` saiu da lista de formas recebidas; `por_loja` também ignora a troca. Novo bloco `trocas` {qtd, credito, recebido}. |
| `core/pdv.js` (venda a custo) | Peça consignada é RECUSADA em venda a preço de custo, com o nome da peça. |
| `core/estoques.js` | `zerar()` — zera o saldo de um local ou de todos; produtos intactos; movimento `ajuste` negativo no kardex por peça; `variacoes.estoque` recalculado como soma dos locais. Só admin. |
| `core/relatorios.js` | `_ROTULO_FORMA` ganhou `troca: 'Crédito de troca'` (saía cru). |
| `servidor.js` | Rota `estoques:zerar` (só-admin, perm `estoque.movimentar`) + migração `migr_tipo_venda_troca_v3270`, que marca as trocas já gravadas pelo texto da `obs`. |
| `estoque.js` | `formMovimentoProduto`: uma coluna por estoque, sem a coluna "tem aqui". Etiquetas somam quando a variação entra em mais de uma loja. |
| `configuracoes.js` | Aba `📦 Estoques` (só admin) com zerar uma loja / todas, confirmação digitando ZERAR. Bloco de ajuste da impressão do cupom na aba Impressoras, visível também em rede. |
| `impressao.js` (novo) | Medidas do cupom em dois níveis: padrão da loja (config) e ajuste só desta máquina (localStorage). Mesma medida vale para a impressão direta e para a do diálogo. |

**Decisões que NÃO podem ser "consertadas" por engano:**

- A troca continua gravando a venda nova com o total CHEIO da peça (R$ 250 no exemplo).
  Isso é de propósito: `venda_itens`, devolução em cadeia e o desconto herdado dependem
  desse formato. Quem separa dinheiro de crédito é o `resumoCaixa`, não o INSERT.
- O excedente devolvido em dinheiro continua saindo por `caixa_movimentos` como sangria.
  Não somar isso de novo no total de vendas — seria contar a saída duas vezes.
- A regra de saldo não-negativo segue em `aplicarEstrito()`, **fora** do `aplicar()`.
  Trocas e devoluções continuam passando pelo `aplicar()` original.

**Verificação:** `testes/teste-troca-caixa.mjs` (31 asserções — inclui o caso 80→250
provando que entram 170 e não 330) e `testes/teste-zerar-estoque.mjs` (37 asserções).
`teste-venda-custo.mjs` atualizado: documentava a regra antiga, em que consignado a
custo era aceito.

**Falhas pré-existentes na suíte** (não são desta versão — conferidas rodando os mesmos
testes no commit `c99dab5`): `teste-consignado-rel` (26 OK / 6 falhas) e
`teste-origem-vendas` (25 OK / 4 falhas). Outros 4 testes não rodam por um problema de
caminho com espaços no nome da pasta, também anterior.

**Backup antes das alterações:** `backups\pre-v3.27.0-2026-09-24\` (os dois `resources.neu`)
e `backups\pre-v3.27.0-2026-09-17\` (os arquivos da impressão do cupom).

---

## 1.0 INCIDENTE 2026-09-24 — rebase travado apagou 97 arquivos

Um `git pull --rebase` da sessão anterior parou no meio (o git não conseguiu apagar
`Portable/extensions/rede` porque o app estava aberto segurando os arquivos). O rebase
ficou pendente em `.git/rebase-merge` e 97 arquivos rastreados sumiram do disco —
ESTADO.MD, CLAUDE.md, GRAPHIFY.md, AGENTS.md e REGRAS-CRITICAS.md entre eles.

Como foi resolvido: salvar os arquivos alterados fora do repositório → remover os
`.lock` do `.git` → `git rebase --abort` → repor os arquivos salvos → commitar.

**Para não repetir:** fechar o Salgueiro Gestão antes de qualquer `git pull`/`rebase`,
e nunca deixar um rebase pendente entre sessões. Se `git status` mostrar dezenas de
` D` e existir `.git/rebase-merge`, é este incidente — NÃO recriar os arquivos à mão,
é só abortar o rebase.

---

## 1.1b v3.26.1 — histórico (2026-09-16)

> **ARMADILHA QUE JÁ CUSTOU UM REEMPACOTAMENTO:** a v3.26.0 foi construída inteira e o
> GitHub recusou na publicação — `v3.26.0 is used by another release`. A tag já estava
> ocupada por uma release anterior, e `git tag -f` NÃO resolve isso (mexe só na tag local).
> Por isso a versão virou 3.26.1. **Antes de escolher número de versão, abrir
> `/releases` e `/tags` no GitHub e ler o que já está publicado.** Ver `REGRAS-CRITICAS.md`.

**Dados da release (quem publica é o Marcio):**

| Campo | Valor |
|---|---|
| Tag | `v3.26.1` |
| Título | v3.26.1 — Estoque pelo produto, etiqueta das peças que entraram, fim do estoque negativo |
| Asset | `Portable\resources.neu` — sha256 `dc82208f22f3c3205efedec43b380352c91f787d384ddceaa58e0a1adc00a4d0` |
| Notas | `release-notes.md` na raiz |

**O que entrou:**

| Área | Mudança |
|---|---|
| `core/produtos.js` | Grade do produto editável por ADMIN. O número é o TOTAL da variação; a diferença vira movimento no Kardex. Entradas vão para o Almoxarifado Central. Devolve `entradas[]` para as etiquetas. |
| `app.js` | Campo de estoque liberado para admin (era `disabled`), aviso vivo da diferença sem redesenhar a grade, e prévia de etiquetas ao salvar. |
| `etiquetas.js` | `abrirEtiquetasLote(itens, {entrada:true})` — modo "só as peças que entraram". |
| `core/pdv.js` | Venda confere o saldo do LOCAL, não o total geral. Sem saldo = RECUSA com peça, local e quantidade. Removido o bloco que aplicava a baixa mesmo faltando peça. |
| `core/importar-vendas.js` | Mesma conferência por local, tudo-ou-nada, com a lista do que falta. |
| `core/estoques.js` | `aplicarEstrito()`, `conferirSaldo()`, `negativos()`, `mapaLocais()`. |
| `estoque.js` | Lista agrupada por produto com saldo por loja; Entrada/Saída do produto inteiro numa tela só. |
| `servidor.js` | Rota `estoques:mapaLocais` (permissão `estoque.ver`). |

**Decisões que NÃO podem ser "consertadas" por engano:**

- A regra de saldo não-negativo está em `aplicarEstrito()`, **fora** do `aplicar()`, de
  propósito — uma trava global mudaria troca e devolução, que o Marcio tirou do escopo
  em 15/09/2026 (ordem repetida 3x). `trocas.js` e `devolucoes.js` conferidos por `diff`
  como idênticos aos originais, inclusive dentro do bundle empacotado.
- Venda sem saldo **trava** (opção A escolhida pelo Marcio). Não foi feita descida
  automática do almoxarifado. Isso cria assimetria proposital: venda trava, troca não.

**Verificação:** `testes/teste-estoque-grade.mjs` — 32 asserções contra SQLite real.
Inclui o caso do furo antigo: venda de 5 numa loja com 2, tendo 15 no total geral, é recusada.

**Backup antes das alterações:** `backups\pre-v3.26.0-2026-09-15\` (18 arquivos, os dois
`resources.neu` inclusive). Restaurar = devolver os dois `resources.neu` de lá.

---

## 1.2 Bug conhecido, ADIADO a pedido do Marcio

A troca grava uma linha em `vendas`, e o `resumoCaixa` (`core/pdv.js`) soma
`SUM(total) FROM vendas WHERE caixa_id=?` sem separar troca — **o fechamento de caixa
infla**, mesmo sem dinheiro ter entrado. O faturamento dos relatórios está CORRETO
(subtrai devoluções). Correção já desenhada, NÃO aplicada:

1. `trocas.js` gravar `tipo_venda='troca'` (a coluna existe desde a v3.19.0)
2. `resumoCaixa` separar Vendas de Trocas
3. dar nome a `'troca'` no mapa de formas em `relatorios.js:298`, onde ela não existe
4. backfill pelas vendas com `obs` começando em `"Troca — venda origem #"`

---

## 2. Git — situação real

Commitado e tagueado até **v3.25.41**. O histórico voltou a acompanhar o disco.

Últimos commits:
- `v3.25.41` — fim do corte na busca do PDV (produto novo ficava invisível)
- `v3.25.40` — troca rápida + importação de vendas por planilha
- `v3.25.39` — fix da saída de estoque, entrada repartida, busca nos estoques, troca de loja no PDV
- `7c37a1e` — push-github.bat para v3.25.38
- `aa4061c` — v3.25.38

> **ATENÇÃO — nada da v3.26.1 está commitado.** O mount da pasta está quebrado desde a
> atualização do Windows de 08/09 (KB5124008 quebrou o Plan9 do Hyper-V), então esta
> sessão não teve `git` nenhum: os arquivos foram escritos direto no disco pela ponte de
> arquivos. O `push-github.bat` foi reescrito para commitar, tagear, enviar e — na
> primeira execução — ligar o `SalgueiroAutoCommit` (`tools/auto-commit.ps1`), que passa
> a commitar sozinho qualquer alteração na pasta 45s depois da última gravação.
>
> A correção do Windows (KB5129195, 14/09) **não se aplica a esta máquina**: build
> 26220.9472, canal Beta do Insider — ramo 26220, enquanto o pacote é do ramo 26200.
> Depende do próximo flight do Beta.

---

## 3. O que foi feito desde o último commit (3.25.20 → 3.25.34)

| Versão | Data | O que mudou |
|---|---|---|
| 3.25.20 | 2026-08-20 | Recibo consignado alinhado ao relatório + ajustes de estoque |
| 3.25.21 | 2026-08-20 | Tela de Estoque abre com lista completa em ordem alfabética |
| 3.25.22 | 2026-08-20 | **FIX CRÍTICO:** fotos foram para arquivos em `dados/fotos/` (fim do OOM no WebView2); ajuste de estoque sem travamento |
| 3.25.23 | 2026-08-22 | Transferência: levar tudo e selecionar vários produtos de uma vez |
| 3.25.25 | 2026-08-22 | Transferir tudo zera a origem + mostra quantidade na lista |
| 3.25.26 | 2026-08-25 | Foto opcional na lista de Produtos e Preços |
| 3.25.27 | 2026-08-25 | Foto opcional no Relatório de Estoque |
| 3.25.28 | 2026-08-25 | Fotos no catálogo + botão cancelar venda + trocas liberadas para todos os perfis |
| 3.25.30 | 2026-08-25 | Fix: desconto de consignado contado duas vezes |
| 3.25.31 | 2026-08-25 | Fix: catálogo voltou a sair com as fotos |
| 3.25.32 | 2026-08-26 | Reparo automático do vínculo foto ↔ produto no boot (fotos não somem mais após restore de backup) |
| 3.25.33 | 2026-08-26 | Fix do updater: troca o arquivo com o app fechado (antes voltava para versão anterior) |
| 3.25.34 | 2026-08-26 | Miniaturas de fotos na listagem do estoque por local (lazy-load) |
| 3.25.35 | 2026-08-31 | Fix OOM migração/reparo fotos; desconto à vista bloqueado com taxa; venda a custo bloqueia categoria; scroll PDV; variação excluída pode ser re-adicionada |
| 3.25.36 | 2026-09-02 | Filtros por fornecedor consignado no Estoque; badge de fornecedor na lista |
| 3.25.37 | 2026-09-02 | Filtro cascata consignado/fornecedor em Produtos e Estoque (SELECT dropdowns) |
| 3.25.38 | 2026-09-02 | Fix do filtro por fornecedor em Produtos (fornecedor_id ausente na API); filtro cascata em Estoques (locais) |
| 3.25.39 | 2026-09-04 | **Fix crítico:** saída de estoque caía no almoxarifado em vez de sair do local. Entrada repartida entre estoques; busca e filtro de zerados em Estoques (locais); troca de loja no PDV sem fechar o caixa |
| 3.25.40 | 2026-09-05 | Troca rápida (sem venda de origem); importação de vendas de planilha para a loja do WhatsApp |
| 3.25.41 | 2026-09-10 | Busca do PDV sem corte (produto novo não aparecia); fotos limitadas a 40 por busca para não estourar memória |

---

## 4. Correções pendentes

> Sessão 2026-08-31 — todos os bugs reportados pelo cliente foram corrigidos na v3.25.35.

- [x] OOM ao gravar/ajustar estoque (migração de fotos + reparo de vínculos)
- [x] Desconto à vista indevido quando forma de pagamento tem taxa (ex.: PIX com custo)
- [x] Venda a preço de custo: desconto de categoria não era bloqueado
- [x] Sem scroll na lista de sugestões do PDV
- [x] Variação excluída (soft-delete) bloqueava re-inserção com mesmo nome

**Próximos passos:**
- [x] `resources.neu` regerado nos DOIS lugares para v3.25.41
- [x] `node tools/graphify.js` para atualizar GRAPHIFY.md
- [x] git commitado e tagueado até v3.25.41
- [ ] **rodar `push-github.bat` no Windows** — envia commits/tags e cria as releases v3.25.39, .40 e .41
- [ ] recompilar o instalador com `makensis salgueiro-setup.nsi` (opcional; o updater usa o resources.neu)

---

## 5. Itens do backlog que continuam abertos

- **Migração `migr_mensagens_v310` ausente no `db.js`** — usuários com permissões
  personalizadas (JSON em `usuarios.permissoes`) ficam sem `mensagens.usar` e o
  chat não abre. Não afeta perfis padrão.
- **Impressão silenciosa do cupom** — aguardando nome da impressora do cliente.
- **Rede multiterminal no cliente** — **CAUSA RAIZ IDENTIFICADA (2026-09-11):** o
  `salgueiro-setup.nsi` roda com `RequestExecutionLevel user`, mas o
  `netsh advfirewall firewall add rule` EXIGE administrador — o `nsExec::Exec`
  falhava **em silêncio** e a regra `SalgueiroRede` nunca existiu na máquina do
  cliente. Corrigido no .nsi (agora `ExecShell "runas"` com UAC + `profile=any`).
  Para as instalações já feitas: rodar `DIAGNOSTICO-REDE.bat` (raiz do projeto)
  como administrador — ele audita tudo, cria a regra, tira a rede do perfil
  "Público" e salva `RELATORIO-REDE-SALGUEIRO.txt` na Área de Trabalho.
- **Teste visual E2E bloqueado** — sandbox sem GTK/WebKit. Substituto: jsdom.
- **Troca rápida não confere dupla devolução** — sem venda de origem não há
  `venda_itens` para comparar. O crédito é limitado ao preço de tabela e a peça
  volta ao estoque, então uma devolução repetida aparece como sobra no balanço.
  Quem precisa da garantia usa "Trocar pela venda de origem".
- **Importação de vendas exige caixa aberto** — as vendas entram no caixa do
  momento. Importar o movimento de ontem lança tudo no caixa de hoje.

---

## 6. Arquitetura — lembretes rápidos

- Fotos ficam em `%APPDATA%/SalgueiroGestao/dados/fotos/` — banco guarda só o nome.
- `servidor-rede-embutido.js` sobrescreve o PS1 a cada boot — editar os dois juntos.
- `runVolatil()` para dados de alta frequência (ping do chat etc.) — nunca `.run()`.
- `resources.neu` existe em DOIS lugares: raiz do projeto (dev/git) e `Portable/resources.neu` (distribuição).
  **Ambos devem ser atualizados a cada release** (o updater distribui o de `Portable/`).
- O instalador `Portable/Salgueiro Gestao Setup.exe` é binário compilado pelo NSIS — não é atualizado
  automaticamente. Recompilar com `makensis salgueiro-setup.nsi` no Windows a cada release.
- Build no sandbox: copiar para `/tmp/build-vXXX`, `neu build --release`, depois ícone com `peresed`.
- GRAPHIFY: rodar `node tools/graphify.js` ao fim de toda sessão com mudança estrutural.
- `estoque:buscar` devolve até 500 linhas, mas **só as 40 primeiras com foto** (as demais
  saem com `foto: null`). A foto vira base64 no servidor — resolver centenas de uma vez
  reintroduz o estouro de memória do WebView2 que a v3.25.22 corrigiu. Se for mexer no
  limite da lista, mexa no limite das FOTOS, não no da lista.

---

## 7. Histórico de máquinas

| Período | Máquina | Caminho |
|---|---|---|
| até ago/2026 | Laptop | `H:\Meu Drive\Projetos\LOJA FISICA SALGUEIRO V2` |
| atual | Desktop | `E:\Projetos\LOJA FISICA SALGUEIRO V2` |

> Experimento de sincronização via Google Drive encerrado: o sandbox Linux não
> monta unidades do Drive, então o `resources.neu` não saia do build.

## Sessão 15/12/2026

- v3.43.5: busca do PDV mostra o saldo do estoque da loja do caixa (caso Boutique Móvel). Código MCP (ponte-mcp.js/mcp-app.js, hunks em servidor.js/app.js/configuracoes.js/config.js) continua NÃO commitado e fora do build.
- Banco real do cliente (15/12 ~16:58) está em PROVAS\auditoria-movel-20261215 (ignorado pelo git; apagar quando o Marcio mandar).
