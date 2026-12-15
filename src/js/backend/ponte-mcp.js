// Ponte MCP do lado do app (Neutralino) — contrato v1 (docs/MCP-CONTRATO.md).
// Copiar este arquivo para src/js/backend/ponte-mcp.js do app e chamar iniciarPonte() no boot.
// O app NÃO abre janela nem rouba foco por causa do MCP: tudo roda em segundo plano.
/* global Neutralino */

/**
 * cfg:
 *  slug        'ml-kennel-core'  -> caixa em %USERPROFILE%\.<slug>\mcp
 *  versao      () => string
 *  acoes       { 'grupo:acao': async (dados) => resultado }   ações específicas do app
 *  leituras    ['grupo:acao', ...]  ações só-leitura (respondem na hora, sem fila)
 *  vivo        () => objeto extra para o vivo.json (ex.: tela atual)
 *  mcpLigado   () => boolean   (padrão: true) — liga/desliga em Configurações
 *  registrar   (texto) => void  log do app
 *  pastas      { dados, logs, ... }   caminhos absolutos exibidos em app:pastas
 *  arquivoLog  caminho absoluto do log do app (para app:log)
 *  config      () => objeto   (para config:ler)
 *  db          { consultar(sql, params) => Promise<linhas[]> }  só-leitura (para db:tabelas / db:consulta)
 *  sair        () => void   (padrão: Neutralino.app.exit) — app:sair só executa com { confirmar: true }
 */
export async function iniciarPonte(cfg) {
  const slug = cfg.slug;
  const perfil = String(await Neutralino.os.getEnv('USERPROFILE')).replace(/\//g, '\\');
  const caixa = `${perfil}\\.${slug}\\mcp`;
  const mkdir = async (d) => { try { await Neutralino.filesystem.createDirectory(d); } catch { /* já existe */ } };
  await mkdir(`${perfil}\\.${slug}`); await mkdir(caixa); await mkdir(`${caixa}\\pedidos`); await mkdir(`${caixa}\\respostas`);

  const log = (t) => { try { cfg.registrar?.(t); } catch { /* */ } };
  const ligado = () => (cfg.mcpLigado ? cfg.mcpLigado() !== false : true);
  const exigir = (c, m) => { if (!c) throw new Error(m); };

  // ---- ações padrão de todo app ----
  const SQL_LEITURA = /^\s*(select|with|pragma\s+table_info|pragma\s+table_list)\b/i;
  const padrao = {
    'app:status': async () => ({ app: slug, versao: cfg.versao(), t: Date.now(), ...(cfg.vivo ? cfg.vivo() : {}), mcp_ligado: ligado() }),
    'app:sair': async ({ confirmar } = {}) => { exigir(confirmar === true, 'app:sair FECHA o app. Recusado: envie confirmar=true somente se o usuário pediu para fechar.'); setTimeout(() => { try { (cfg.sair || (() => Neutralino.app.exit()))(); } catch { /* */ } }, 300); return { ok: true }; },
    'app:pastas': async () => cfg.pastas || {},
    'app:log': async ({ linhas = 100 } = {}) => {
      exigir(cfg.arquivoLog, 'Este app não informou o arquivo de log.');
      let txt = ''; try { txt = await Neutralino.filesystem.readFile(cfg.arquivoLog); } catch (e) { throw new Error(`Não consegui ler o log (${e.message || e.code}).`); }
      const todas = txt.split(/\r?\n/); const n = Math.min(Math.max(Number(linhas) || 100, 1), 1000);
      return { arquivo: cfg.arquivoLog, total: todas.length, linhas: todas.slice(-n) };
    }
  };
  if (cfg.config) padrao['config:ler'] = async () => cfg.config();
  if (cfg.db) {
    padrao['db:tabelas'] = async () => cfg.db.consultar("SELECT name, type FROM sqlite_master WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%' ORDER BY name", []);
    padrao['db:consulta'] = async ({ sql, parametros = [], limite = 200 } = {}) => {
      exigir(typeof sql === 'string' && sql.trim(), 'Informe o SQL.');
      exigir(SQL_LEITURA.test(sql), 'Só consultas de leitura (SELECT / WITH / PRAGMA table_info) são permitidas.');
      const limpo = sql.trim().replace(/;\s*$/, '');
      exigir(!limpo.includes(';'), 'Uma consulta por vez (sem ponto e vírgula no meio; use "parametros" para valores com ;).');
      exigir(!/\b(insert|update|delete|drop|alter|create|replace|attach|detach|vacuum|reindex)\b/i.test(limpo), 'Consulta com palavra de escrita (INSERT/UPDATE/DELETE/DROP/ALTER/CREATE/REPLACE/ATTACH/VACUUM). Só leitura é permitida.');
      const max = Math.min(Math.max(Number(limite) || 200, 1), 2000);
      const linhas = await cfg.db.consultar(sql, Array.isArray(parametros) ? parametros : []);
      return { total: linhas.length, truncado: linhas.length > max, linhas: linhas.slice(0, max) };
    };
  }
  const ACOES = { ...padrao, ...(cfg.acoes || {}) };
  const LEITURAS = new Set(['app:status', 'app:pastas', 'app:log', 'config:ler', 'db:tabelas', 'db:consulta', ...(cfg.leituras || [])]);

  // ---- caixa de correio ----
  let lendo = false; let fila = Promise.resolve();
  const emAndamento = new Set(); const atendidos = [];
  const lista = async (d) => { try { return (await Neutralino.filesystem.readDirectory(d)).filter((e) => e.type === 'FILE'); } catch { return []; } };
  for (const sub of ['pedidos', 'respostas']) for (const e of await lista(`${caixa}\\${sub}`)) { try { await Neutralino.filesystem.remove(`${caixa}\\${sub}\\${e.entry}`); } catch { /* */ } }

  async function responder(id, corpo) {
    const tmp = `${caixa}\\respostas\\${id}.tmp`; const fim = `${caixa}\\respostas\\${id}.json`;
    await Neutralino.filesystem.writeFile(tmp, JSON.stringify({ id, ...corpo }));
    try { await Neutralino.filesystem.remove(fim); } catch { /* */ }
    await Neutralino.filesystem.move(tmp, fim);
  }
  async function atender(id, pedido) {
    const acao = String(pedido?.acao || '');
    try {
      exigir(ligado(), 'O controle pelo Claude está desligado neste app (Configurações → Controle pelo Claude).');
      const fn = ACOES[acao]; exigir(fn, `Ação desconhecida: ${acao}`);
      log(`mcp ${acao}`);
      const r = await fn(pedido.dados || {});
      await responder(id, { ok: true, resultado: r === undefined ? { ok: true } : r });
    } catch (e) { log(`mcp ${acao} ERRO ${e.message}`); await responder(id, { ok: false, erro: String(e?.message || e) }).catch(() => {}); }
  }
  async function ler() {
    if (lendo) return; lendo = true;
    try {
      for (const e of await lista(`${caixa}\\pedidos`)) {
        if (!/^[A-Za-z0-9_-]{1,64}\.json$/.test(e.entry)) continue;
        const id = e.entry.slice(0, -5); if (emAndamento.has(id) || atendidos.includes(id)) continue;
        const arq = `${caixa}\\pedidos\\${e.entry}`; let pedido;
        try { pedido = JSON.parse(await Neutralino.filesystem.readFile(arq)); }
        catch { atendidos.push(id); try { await Neutralino.filesystem.remove(arq); } catch { /* */ } responder(id, { ok: false, erro: 'Pedido ilegível.' }).catch(() => {}); continue; }
        try { await Neutralino.filesystem.remove(arq); } catch { /* */ }
        atendidos.push(id); if (atendidos.length > 500) atendidos.shift();
        emAndamento.add(id);
        const p = LEITURAS.has(String(pedido?.acao || '')) ? atender(id, pedido) : (fila = fila.then(() => atender(id, pedido)));
        p.finally(() => emAndamento.delete(id));
      }
    } finally { lendo = false; }
  }
  const vivo = async () => {
    const d = { versao: cfg.versao(), t: Date.now(), mcp_ligado: ligado(), ...(cfg.vivo ? cfg.vivo() : {}) };
    await Neutralino.filesystem.writeFile(`${caixa}\\vivo.json`, JSON.stringify(d));
  };
  const i1 = setInterval(ler, 200);
  const i2 = setInterval(() => { vivo().catch(() => {}); }, 1000);
  await vivo();
  log(`mcp: caixa ${caixa}`);
  return { caixa, acoes: Object.keys(ACOES), parar: () => { clearInterval(i1); clearInterval(i2); } };
}
