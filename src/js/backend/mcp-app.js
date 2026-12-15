// Salgueiro Gestão — controle pelo Claude (MCP). O Claude controla o app SEM usar tela, mouse, teclado nem janela.
// Tudo passa pelo MESMO roteador da tela (servidor.js::processar via apiMcp): login/licença/permissões/fila/trava de admin
// valem igual. Nada de SQL de escrita à parte. A sessão do MCP é a de um administrador real do banco, sem senha,
// gravada na auditoria como "(Claude/MCP)".
//
// REGRAS DESTA CAMADA (decisão do Marcio, 2026-12-10)
//  - Caixa de PDV é POR TERMINAL: o MCP age como o terminal deste computador (_terminal = localStorage.salg_terminal_id),
//    exatamente como _comTerminal() do app.js.
//  - O MCP NÃO dá desconto e NÃO vende a preço de custo: venda:registrar recusa desconto, cortesia, pontos e tipo custo.
//  - Rotas que NÃO existem aqui: dev:*, auth:login, auth:trocarSenha, auth:autorizarDesconto, app:fecharEmergencia,
//    backup:manual, backup:restaurar, backup:espelhoEscolher, nuvem:conectar, rede:abrirNavegador, config:imprimir
//    (e também servidor:ligar, rede:aplicar, nuvem:salvarClientId/desconectar, licenca:renovar, mensagens/avisos).
//  - Backup: cópia local pela mesma função da cópia automática; restaurar só por backup:restaurarLocal com confirmar:true.
//  - Exportações xlsx/pdf são gravadas em %USERPROFILE%\.ml-salgueiro-gestao\mcp\exportados\ e a resposta traz SÓ o caminho.
//  - Imagens (data:image, logos) nunca saem: viram '[imagem omitida]'. Colunas senha*/hash* nunca saem.
// Ids "grupo:acao" iguais aos de mcp/server/acoes-app.js (o teste confere).
import { iniciarPonte } from './ponte-mcp.js';

export const SLUG = 'ml-salgueiro-gestao';
const exigir = (c, m) => { if (!c) throw new Error(m); };
const SEGREDO = /(^|_)(senha|password|hash|token|secret|segredo)|senha_hash/i;
const CHAVES_INTERNAS = /^_/;
const CHAVES_DESCONTO = new Set(['desconto_token', 'desconto_autorizado_por', 'desconto_motivo']);
const LIMITE_PADRAO = 300;

/** Troca imagens e segredos por texto seguro, em qualquer profundidade. */
export function limpar(v, prof = 0) {
  if (prof > 12) return '[profundo demais]';
  if (typeof v === 'string') return /^data:image\//i.test(v) ? '[imagem omitida]' : v;
  if (Array.isArray(v)) return v.map((x) => limpar(x, prof + 1));
  if (v && typeof v === 'object') {
    const o = {};
    for (const [k, x] of Object.entries(v)) {
      if (SEGREDO.test(k)) continue;
      if (/^(logo|logo_cupom)$/.test(k)) { o[k] = x ? '[imagem omitida]' : x; continue; }
      o[k] = limpar(x, prof + 1);
    }
    return o;
  }
  return v;
}

/** Corta listas muito longas (a resposta do MCP não deve ter megabytes). */
export function compactar(r, limite = LIMITE_PADRAO) {
  if (!r || typeof r !== 'object' || Array.isArray(r)) return r;
  const o = { ...r };
  for (const [k, v] of Object.entries(r)) {
    if (Array.isArray(v) && v.length > limite) { o[k] = v.slice(0, limite); o[`${k}_total`] = v.length; o.truncado = true; }
  }
  if (o.truncado) o.aviso = `Lista cortada em ${limite} itens. Refine o filtro ou aumente "limite" (até 2000).`;
  return o;
}

const b64ParaBytes = (b64) => {
  const bin = atob(String(b64).replace(/\s+/g, ''));
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
};
const carimbo = () => new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);

/**
 * deps = { api(canal,payload), consultar(sql,params), copiaAgora(motivo), perfil, terminal(), versao(), registrar(txt),
 *          escreverBinario(caminho, bytes), lerBinario(caminho), mkdir(caminho) }
 */
export function criarAcoes(deps) {
  const { api, consultar, copiaAgora, perfil } = deps;
  const pastaCaixa = `${perfil}\\.${SLUG}\\mcp`;
  const pastaExportados = `${pastaCaixa}\\exportados`;
  const registrar = deps.registrar || (() => {});
  const acoes = {}; const leituras = [];

  // ---------- núcleo
  async function chamar(canal, payload = {}) {
    const limpo = {};
    for (const [k, v] of Object.entries(payload || {})) { if (v !== undefined && !CHAVES_INTERNAS.test(k)) limpo[k] = v; }
    limpo._terminal = deps.terminal();
    const r = await api(canal, limpo);
    if (!r || r.ok === false) {
      const e = new Error(String((r && r.erro) || `O app recusou "${canal}" sem explicar o motivo.`));
      if (r && r.precisaConfirmar) e.precisaConfirmar = true;
      throw e;
    }
    return r;
  }
  async function gravarArquivo(r, prefixo, ext) {
    exigir(r && r.buffer, 'O app não devolveu o arquivo.');
    const bytes = b64ParaBytes(r.buffer);
    await deps.mkdir(pastaCaixa); await deps.mkdir(pastaExportados);
    const arquivo = `${pastaExportados}\\${prefixo}-${carimbo()}.${ext}`;
    await deps.escreverBinario(arquivo, bytes);
    const { buffer, ...resto } = r;
    return { ...limpar(resto), arquivo, tamanho_kb: Math.round(bytes.length / 102.4) / 10 };
  }
  const base = (d = {}) => { const o = { ...d }; delete o.confirmar; delete o.limite; for (const k of CHAVES_DESCONTO) delete o[k]; return o; };
  const confirmado = (d, msg) => exigir(d && d.confirmar === true, `${msg} Confirme com o usuário e envie confirmar: true.`);

  /** def(id, canal, opções) — ação simples sobre uma rota. */
  function def(id, canal, o = {}) {
    if (o.leitura) leituras.push(id);
    acoes[id] = async (d = {}) => {
      if (o.confirmar) confirmado(d, o.confirmar);
      const entrada = o.entrada ? await o.entrada(d) : base(d);
      const r = await chamar(canal, entrada);
      if (o.arquivo) return gravarArquivo(r, o.nome || id.replace(/[:_]/g, '-'), o.arquivo);
      const lim = Math.min(Math.max(Number(d.limite) || LIMITE_PADRAO, 1), 2000);
      const saida = o.saida ? o.saida(r, d) : r;
      registrar(`mcp ${id}`);
      return compactar(limpar(saida), lim);
    };
  }
  const L = { leitura: true };

  // ---------- painel e app
  def('loja:resumo', 'dashboard:resumo', L);
  def('loja:licenca', 'licenca:status', L);
  def('loja:permissoes', 'permissoes:catalogo', L);
  def('loja:atualizacao', 'updater:verificar', { ...L, entrada: () => ({ versaoAtual: deps.versao() }) });
  def('loja:impressoras', 'config:listarImpressoras', L);

  // ---------- categorias e produtos
  def('categorias:listar', 'categorias:listar', L);
  def('categorias:salvar', 'categorias:salvar');
  def('categorias:excluir', 'categorias:excluir', { confirmar: 'Excluir categoria de produtos.' });
  def('produtos:listar', 'produtos:listar', L);
  def('produtos:obter', 'produtos:obter', L);
  acoes['produtos:salvar'] = async (d = {}) => {
    const p = base(d);
    if (p.foto_caminho) {
      const bytes = await deps.lerBinario(String(p.foto_caminho));
      exigir(bytes && bytes.length < 1.1e6, 'Foto maior que 1 MB: reduza a imagem antes.');
      const ext = ((/\.([a-z0-9]+)$/i.exec(p.foto_caminho) || [])[1] || '').toLowerCase();
      const mime = { jpg: 'jpeg', jpeg: 'jpeg', png: 'png', webp: 'webp', gif: 'gif' }[ext];
      exigir(mime, 'A foto precisa ser jpg, png, webp ou gif.');
      let bin = ''; for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
      p.foto = `data:image/${mime};base64,${btoa(bin)}`;
    }
    delete p.foto_caminho;
    if (typeof p.foto === 'string' && !/^data:image\//.test(p.foto) && !/^[\w.\-]+\.(jpe?g|png|webp|gif)$/i.test(p.foto)) delete p.foto;
    registrar('mcp produtos:salvar');
    return limpar(await chamar('produtos:salvar', p));
  };
  def('produtos:excluir', 'produtos:excluir', { confirmar: 'Excluir produto (some do cadastro).' });

  // ---------- estoque
  def('estoque:buscar', 'estoque:buscar', L);
  def('estoque:listar', 'estoque:listarCompleto', L);
  def('estoque:reposicao', 'estoque:reposicao', L);
  def('estoque:kardex', 'estoque:kardex', L);
  def('estoque:movimentar', 'estoque:movimentar');
  def('estoque:exportar_xlsx', 'estoque:exportarXlsx', { arquivo: 'xlsx', nome: 'estoque' });
  def('estoque:exportar_xlsx_filtrado', 'estoque:exportarXlsxFiltrado', { arquivo: 'xlsx', nome: 'produtos' });
  def('etiquetas:pendentes', 'codigos:etiquetasTrocar', L);
  def('etiquetas:marcar_trocada', 'codigos:marcarTrocada');

  // ---------- locais de estoque, transferências
  def('locais:listar', 'estoques:listar', L);
  def('locais:salvar', 'estoques:salvar');
  def('locais:desativar', 'estoques:desativar', { confirmar: 'Desativar local de estoque.' });
  def('locais:conteudo', 'estoques:conteudo', L);
  def('locais:variacoes', 'estoques:variacoesNoLocal', L);
  def('locais:por_variacao', 'estoques:porVariacao', L);
  def('locais:mapa', 'estoques:mapaLocais', L);
  def('locais:transferir', 'estoques:transferir', { confirmar: 'Transferir peças entre locais (gera romaneio).' });
  def('locais:transferir_tudo', 'estoques:transferirTudo', { confirmar: 'Transferir TODO o conteúdo de um local para outro.' });
  def('locais:zerar', 'estoques:zerar', { confirmar: 'Zerar o saldo de estoque (irreversível sem backup).' });
  def('locais:transferencias', 'estoques:transferencias', L);
  def('locais:romaneio', 'estoques:romaneio', L);
  def('locais:conteudo_xlsx', 'estoques:conteudoXlsx', { arquivo: 'xlsx', nome: 'balanco-local' });
  def('locais:romaneio_pdf', 'estoques:romaneio-pdf', { arquivo: 'pdf', nome: 'romaneio' });
  def('locais:relatorio_transferencias_pdf', 'estoques:relatorio-transferencias-pdf', { arquivo: 'pdf', nome: 'transferencias' });
  def('recuperacao:posicao', 'recuperacao:posicao', L);
  def('recuperacao:previa', 'recuperacao:previa', L);
  acoes['recuperacao:confirmar'] = async (d = {}) => {
    confirmado(d, 'Lançar vendas recuperadas (mexe em vendas e estoque).');
    const p = base(d);
    // A recuperação vira DESCONTO quando o recebido é menor que a tabela: o MCP não dá desconto.
    const pv = await chamar('recuperacao:previa', p);
    const tabela = Number(pv.total && pv.total.valor) || 0;
    const recebido = (Array.isArray(p.pagamentos) ? p.pagamentos : []).reduce((s, g) => s + (Number(g && g.valor) || 0), 0);
    exigir(recebido + 0.009 >= tabela, `O MCP não dá desconto: o recebido (R$ ${recebido.toFixed(2)}) é menor que o valor de tabela (R$ ${tabela.toFixed(2)}). Ajuste os pagamentos ou faça pela tela.`);
    registrar('mcp recuperacao:confirmar');
    return limpar(await chamar('recuperacao:confirmar', p));
  };

  // ---------- clientes e crediário
  def('clientes:listar', 'clientes:listar', L);
  def('clientes:obter', 'clientes:obter', L);
  def('clientes:salvar', 'clientes:salvar');
  def('clientes:excluir', 'clientes:excluir', { confirmar: 'Excluir cliente.' });
  def('clientes:categorias', 'clientes:listarCategorias', L);
  def('clientes:categoria_salvar', 'clientes:salvarCategoria');
  def('clientes:categoria_excluir', 'clientes:excluirCategoria', { confirmar: 'Excluir categoria de clientes.' });
  def('clientes:aniversariantes', 'clientes:aniversariantes', L);
  def('clientes:exportar_xlsx', 'clientes:exportar', { arquivo: 'xlsx', nome: 'clientes' });
  def('clientes:importar', 'clientes:importar', { confirmar: 'Importar clientes em lote.' });
  def('crediario:abertas', 'crediario:abertas', L);
  def('crediario:receber', 'crediario:receber', { confirmar: 'Receber parcela do crediário (entra no caixa deste computador).' });

  // ---------- fornecedores e compras
  def('fornecedores:listar', 'fornecedores:listar', L);
  def('fornecedores:salvar', 'fornecedores:salvar');
  def('fornecedores:excluir', 'fornecedores:excluir', { confirmar: 'Excluir fornecedor.' });
  def('compras:listar', 'compras:listar', L);
  def('compras:obter', 'compras:obter', L);
  def('compras:criar', 'compras:criar');
  def('compras:receber', 'compras:receber', { confirmar: 'Receber compra (entra estoque e gera conta a pagar).' });
  def('compras:cancelar', 'compras:cancelar', { confirmar: 'Cancelar compra.' });

  // ---------- financeiro e consignação
  def('financeiro:listar', 'financeiro:listar', L);
  def('financeiro:fluxo', 'financeiro:fluxo', L);
  def('financeiro:salvar', 'financeiro:salvar');
  def('financeiro:baixar', 'financeiro:baixar', { confirmar: 'Dar baixa (pagar/receber) no lançamento.' });
  def('financeiro:excluir', 'financeiro:excluir', { confirmar: 'Excluir lançamento financeiro.' });
  def('consignacao:resumo', 'consignacao:resumo', L);
  def('consignacao:listar', 'consignacao:listar', L);
  def('consignacao:acertar', 'consignacao:acertar', { confirmar: 'Acertar consignado com o fornecedor (paga o repasse).' });

  // ---------- lojas
  def('lojas:listar', 'lojas:listar', L);
  def('lojas:salvar', 'lojas:salvar');
  def('lojas:excluir', 'lojas:excluir', { confirmar: 'Excluir loja.' });

  // ---------- caixa (POR TERMINAL) e vendas
  def('caixa:atual', 'pdv:caixaAtual', L);
  def('caixa:de_outros', 'pdv:caixasDeOutros', L);
  def('caixa:assumir', 'pdv:assumirCaixa', { confirmar: 'Assumir para este computador um caixa aberto em outro terminal.' });
  def('caixa:abrir', 'pdv:abrirCaixa');
  def('caixa:movimento', 'pdv:movimentoCaixa');
  def('caixa:resumo', 'pdv:resumoCaixa', L);
  def('caixa:fechar', 'pdv:fecharCaixa', { confirmar: 'Fechar o caixa deste computador.' });
  def('caixa:trocar_loja', 'pdv:trocarLoja');
  acoes['venda:registrar'] = async (d = {}) => {
    confirmado(d, 'Registrar venda (baixa estoque e entra no caixa).');
    const p = base(d);
    exigir(!(Number(p.desconto) > 0), 'O MCP não dá desconto. Venda pelo preço de tabela (descontos automáticos da loja continuam valendo).');
    exigir(!(Array.isArray(p.itens) && p.itens.some((i) => Number(i && i.desconto) > 0)), 'O MCP não dá desconto em peça.');
    exigir(String(p.tipo_venda || 'normal') !== 'custo', 'O MCP não faz venda a preço de custo.');
    exigir(!(Number(p.pontos_resgatar) > 0), 'O MCP não resgata pontos (é desconto).');
    exigir(!(Array.isArray(p.pagamentos) && p.pagamentos.some((g) => g && g.forma === 'cortesia')), 'O MCP não lança cortesia (é desconto de 100%).');
    p.tipo_venda = 'normal';
    registrar('mcp venda:registrar');
    return limpar(await chamar('pdv:venda', p));
  };
  def('venda:obter', 'pdv:obterVenda', L);
  def('venda:listar_caixa', 'pdv:listarVendas', L);
  def('venda:listar', 'pdv:listarVendasGeral', L);
  def('venda:cancelar', 'pdv:cancelarVenda', { confirmar: 'Cancelar venda (devolve estoque e estorna o caixa).' });
  def('devolucoes:itens_venda', 'devolucoes:itensVenda', L);
  def('devolucoes:registrar', 'devolucoes:registrar', { confirmar: 'Registrar devolução (volta estoque e sai dinheiro/vale).' });
  def('devolucoes:listar', 'devolucoes:listar', L);
  def('vales:consultar', 'vales_troca:consultar', L);
  def('vales:listar', 'vales_troca:listar', L);
  def('trocas:registrar', 'trocas:registrar', { confirmar: 'Registrar troca de peças de uma venda.' });
  def('trocas:registrar_rapida', 'trocas:registrarRapida', { confirmar: 'Registrar troca rápida.' });
  def('vendas:importar_analisar', 'vendas:importarAnalisar', L);
  def('vendas:importar_confirmar', 'vendas:importarConfirmar', {
    confirmar: 'Importar vendas (lança vendas e baixa estoque).',
    entrada: (d) => {
      const p = base(d);
      exigir(!(Array.isArray(p.linhas) && p.linhas.some((l) => Object.entries(l || {}).some(([k, v]) => /^desconto/i.test(k) && Number(String(v).replace(',', '.')) > 0))),
        'O MCP não dá desconto: a planilha tem coluna de desconto preenchida. Importe pela tela.');
      return p;
    }
  });

  // ---------- pontos
  def('pontos:config', 'pontos:config', L);
  def('pontos:salvar_config', 'pontos:salvarConfig');
  def('pontos:saldo', 'pontos:saldo', L);
  def('pontos:historico', 'pontos:historico', L);
  def('pontos:ajustar', 'pontos:ajustar', { confirmar: 'Ajustar pontos de fidelidade do cliente.', entrada: (d) => ({ clienteId: d.cliente_id, pontos: d.pontos, obs: d.obs }) });

  // ---------- relatórios
  def('relatorios:vendas', 'relatorios:vendas', L);
  def('relatorios:abc', 'relatorios:abc', L);
  def('relatorios:mais_vendidos', 'relatorios:maisVendidos', L);
  def('relatorios:paradas', 'relatorios:paradas', L);
  def('relatorios:estoque', 'relatorios:estoque', L);
  def('relatorios:receita_por_loja', 'relatorios:receitaPorLoja', L);
  def('relatorios:consignados', 'relatorios:consignados', L);
  def('relatorios:evento', 'relatorios:evento', L);
  def('relatorios:eventos', 'relatorios:eventos', L);
  def('relatorios:acompanhadas', 'relatorios:acompanhadas', L);
  def('relatorios:ranking', 'relatorios:ranking', L);
  def('relatorios:ranking_periodo', 'relatorios:rankingPeriodo', L);
  def('relatorios:vendas_fornecedor', 'relatorios:listarVendasFornecedor', L);
  def('relatorios:evento_xlsx', 'relatorios:eventoXlsx', { arquivo: 'xlsx', nome: 'evento' });
  def('relatorios:acompanhadas_xlsx', 'relatorios:acompanhadasXlsx', { arquivo: 'xlsx', nome: 'acompanhadas' });
  def('relatorios:ranking_xlsx', 'relatorios:rankingXlsx', { arquivo: 'xlsx', nome: 'ranking' });
  def('relatorios:ranking_periodo_xlsx', 'relatorios:rankingPeriodoXlsx', { arquivo: 'xlsx', nome: 'ranking-periodo' });
  def('relatorios:recibo_consignado_pdf', 'relatorios:reciboConsignado', { arquivo: 'pdf', nome: 'recibo-consignado' });
  def('catalogo:categorias', 'catalogo:categorias', L);
  def('catalogo:gerar_pdf', 'catalogo:gerar', { arquivo: 'pdf', nome: 'catalogo' });

  // ---------- usuários (sem senha: o MCP nunca lê, cria nem troca senha)
  def('usuarios:listar', 'auth:listarUsuarios', L);
  acoes['usuarios:editar'] = async (d = {}) => {
    confirmado(d, 'Alterar perfil, permissões ou ativação de um usuário.');
    const lista = await chamar('auth:listarUsuarios', {});
    const u = (lista.usuarios || []).find((x) => Number(x.id) === Number(d.id));
    exigir(u, `Usuário #${d.id} não encontrado. Use usuarios:listar.`);
    const p = { id: u.id, nome: d.nome ?? u.nome, usuario: u.usuario, perfil: d.perfil ?? u.perfil, ativo: d.ativo ?? !!u.ativo,
      permissoes: d.permissoes ?? u.permissoes_efetivas };
    registrar('mcp usuarios:editar');
    return limpar(await chamar('auth:salvarUsuario', p));
  };

  // ---------- configurações
  def('config:salvar', 'config:salvar', {
    confirmar: 'Alterar configurações da loja.',
    entrada: (d) => {
      const v = { ...(d.valores || {}) };
      for (const k of ['mcp_ligado', 'modo_servidor', 'logo', 'logo_cupom']) delete v[k];
      exigir(Object.keys(v).length, 'Informe "valores" (ex.: {"cupom_papel_mm":"80"}). mcp_ligado, modo_servidor e logos não mudam por aqui.');
      return v;
    },
    saida: (r) => ({ ok: true, config: r.config })
  });
  def('config:icone_status', 'config:iconeStatus', L);

  // ---------- backup (restaurar só por restaurarLocal com confirmar:true)
  def('backup:listar', 'backup:listarLocais', L);
  def('backup:espelho_status', 'backup:espelhoStatus', L);
  def('backup:salvar_agora', 'backup:salvarAgora');
  def('backup:pre_atualizacao', 'backup:preAtualizacao');
  acoes['backup:copia_agora'] = async (d = {}) => {
    const dest = await copiaAgora(d.motivo || 'mcp');
    exigir(dest, 'A cópia não foi gerada (banco vazio, em troca ou ocupado). Tente de novo em instantes.');
    registrar('mcp backup:copia_agora');
    return { ok: true, arquivo: String(dest).replace(/\//g, '\\') };
  };
  acoes['backup:restaurar'] = async (d = {}) => {
    confirmado(d, 'Restaurar um backup SUBSTITUI os dados atuais e reinicia o app.');
    exigir(d.nome, 'Informe o nome do backup (veja backup:listar).');
    try {
      registrar('mcp backup:restaurar');
      return limpar(await chamar('backup:restaurarLocal', { nome: String(d.nome), confirmado: d.aceito_perder_dados === true }));
    } catch (e) {
      if (e.precisaConfirmar) throw new Error(`${e.message} Se o usuário aceitar perder essa diferença, repita com aceito_perder_dados: true.`);
      throw e;
    }
  };

  // ---------- nuvem, rede e servidor (só consulta)
  def('nuvem:status', 'nuvem:status', L);
  def('nuvem:backup', 'nuvem:backup', { confirmar: 'Enviar um backup do banco para a nuvem do usuário.' });
  def('rede:status', 'rede:status', L);
  def('rede:diagnostico', 'rede:diagnostico', { ...L, saida: (r) => ({ ...r, app: String(r.app || '').split(/\r?\n/).slice(-300).join('\n'), rede: String(r.rede || '').split(/\r?\n/).slice(-300).join('\n') }) });
  def('servidor:status', 'servidor:status', L);

  /** Consulta de leitura ao banco (db:consulta): remove colunas de senha e hash, e imagens. */
  const consultarLeitura = async (sql, params) => limpar(await consultar(sql, params));
  return { acoes, leituras, consultarLeitura, pastaExportados, pastaCaixa };
}

// ---------------------------------------------------------------- boot (uma linha em app.js, dentro de if (NO_APP))
let ponteAtual = null;
export async function iniciar(opcoes = {}, deps = {}) {
  if (ponteAtual) return ponteAtual;
  const nl = deps.nl ?? globalThis.Neutralino;
  const srv = deps.servidor ?? await import('./servidor.js');
  const amb = deps.ambiente ?? await import('./ambiente.js');
  const perfil = String(await nl.os.getEnv('USERPROFILE')).replace(/\//g, '\\');
  const pastaCaixa = `${perfil}\\.${SLUG}\\mcp`;
  const arquivoLog = `${pastaCaixa}\\app.log`;
  const linhas = []; let sujo = false;
  const registrar = (t) => { linhas.push(`${new Date().toISOString()} ${t}`); if (linhas.length > 400) linhas.shift(); sujo = true; };
  const gravarLog = async () => { if (!sujo) return; sujo = false; try { await nl.filesystem.writeFile(arquivoLog, `${linhas.join('\n')}\n`); } catch { sujo = true; } };
  const terminal = deps.terminal ?? (() => {
    try {
      let id = localStorage.getItem('salg_terminal_id');
      if (!id) { id = `PC-${Math.random().toString(16).slice(2, 10).toUpperCase()}`; localStorage.setItem('salg_terminal_id', id); }
      return id;
    } catch { return 'PC-MCP'; }
  });
  const versao = () => { try { return amb.versaoApp(); } catch { return '0.0.0'; } };
  const mkdir = async (d) => { try { await nl.filesystem.createDirectory(d); } catch { /* já existe */ } };
  const api = deps.api ?? srv.apiMcp;
  const { acoes, leituras, consultarLeitura } = criarAcoes({
    api, consultar: deps.consultar ?? (async (sql, p) => srv.mcpConsultar(sql, p)), copiaAgora: deps.copiaAgora ?? srv.mcpCopiaAgora,
    perfil, terminal, versao, registrar, mkdir,
    escreverBinario: deps.escreverBinario ?? (async (c, bytes) => nl.filesystem.writeBinaryFile(c, bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))),
    lerBinario: deps.lerBinario ?? (async (c) => new Uint8Array(await nl.filesystem.readBinaryFile(c)))
  });
  let dados = null;
  try { dados = String(deps.dirDados ? await deps.dirDados() : await amb.dirDados()).replace(/\//g, '\\'); } catch { /* sem pasta de dados */ }
  ponteAtual = await iniciarPonte({
    slug: SLUG,
    versao,
    vivo: () => ({ terminal: terminal(), caixa_por_terminal: true }),
    mcpLigado: () => (deps.ligado ? deps.ligado() : srv.mcpLigado()),
    registrar, arquivoLog,
    pastas: { dados, caixaMcp: pastaCaixa, exportados: `${pastaCaixa}\\exportados`, log: arquivoLog },
    config: async () => limpar((await api('config:obter', { _terminal: terminal() })).config || {}),
    db: { consultar: consultarLeitura },
    acoes, leituras
  });
  const temporizador = setInterval(gravarLog, 3000);
  const parar = ponteAtual.parar;
  ponteAtual.parar = () => { clearInterval(temporizador); parar(); ponteAtual = null; };
  registrar(`mcp: ponte iniciada (app ${versao()}, ${Object.keys(acoes).length} ações específicas)`);
  return ponteAtual;
}
