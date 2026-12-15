// Movimentação de estoque, kardex e reposição
import { auditar } from './util.js';
import { filtrarEstoque, descreverFiltro, filtroAtivo } from './filtro-estoque.js';
import * as estoques from './estoques.js';

const arred = (n) => Math.round((Number(n) || 0) * 100) / 100;

// Busca variações por código de barras, nome ou referência.
//
// O teto era 40 e a tela do PDV ainda cortava em 8. Quem cadastrava produto novo
// pesquisava, não achava e concluía que o cadastro não tinha entrado — mas era o
// corte: a ordem é alfabética, então quem estava no fim da lista nunca aparecia.
// Agora o teto é folgado e a tela mostra tudo, com rolagem. (v3.25.41)
//
// v3.43.5 — com `lojaId` (caixa do PDV), `estoque` passa a ser o saldo do estoque
// DAQUELA loja e `estoque_total` guarda o total geral. Antes o PDV mostrava só o
// total geral: o caixa da Boutique Móvel via peças que só existiam nas outras
// lojas. Sem `lojaId` (relatórios, troca, devolução) nada muda: `estoque` = total.
function buscarVariacoes(db, termo, lojaId) {
  const t = String(termo || '').trim();
  if (!t) return { ok: true, variacoes: [] };
  const like = `%${t}%`;
  const linhas = db.prepare(`
    SELECT v.id, v.cor, v.tamanho, v.codigo_barras, v.estoque,
           p.id AS produto_id, p.nome AS produto, p.referencia, p.preco_custo, p.preco_venda,
           COALESCE(v.foto, p.foto) AS foto,
           COALESCE(p.consignado,0) AS consignado,
           p.fornecedor_id,
           COALESCE(fo.nome,'') AS fornecedor
    FROM variacoes v
    JOIN produtos p ON p.id = v.produto_id
    LEFT JOIN fornecedores fo ON fo.id = p.fornecedor_id
    WHERE v.ativo = 1 AND p.ativo = 1
      AND (v.codigo_barras = ? OR p.nome LIKE ? OR p.referencia LIKE ?)
    ORDER BY p.nome, v.cor, v.tamanho
    LIMIT 500
  `).all(t, like, like);
  const local = lojaId ? estoques.daLoja(db, Number(lojaId)) : null;
  if (local && linhas.length) {
    const sel = db.prepare('SELECT qtd FROM estoque_saldos WHERE estoque_id=? AND variacao_id=?');
    for (const v of linhas) {
      const r = sel.get(local.id, v.id);
      v.estoque_total = v.estoque;
      v.estoque = r ? Number(r.qtd) : 0;
      v.estoque_local = local.nome;
    }
  }
  return { ok: true, variacoes: linhas, estoque_local: local ? local.nome : null };
}

// tipo: 'entrada' | 'saida' | 'ajuste'
//
// Todo movimento acontece DENTRO de um local. O total geral (variacoes.estoque)
// e sempre a soma dos saldos dos locais, entao os dois lados andam juntos:
//   entrada: local +qtd  e  total +qtd   (sem local => almoxarifado central)
//   saida:   local -qtd  e  total -qtd   (limite = saldo DAQUELE local)
//   ajuste:  local = qtd e  total +/- a diferenca (contagem de inventario)
//
// Ate a v3.25.38 a saida validava contra o TOTAL e, sem estoque_id, jogava o
// movimento no almoxarifado: a peca saia do total mas continuava no saldo da
// loja e o almoxarifado ficava negativo. Parecia que a peca tinha trocado de
// estoque em vez de sair de verdade. (fix v3.25.39)
function movimentar(db, p, quem) {
  const v = db.prepare(`
    SELECT v.id, v.estoque, v.produto_id, p.preco_custo,
           COALESCE((SELECT SUM(x.estoque) FROM variacoes x
                     WHERE x.produto_id = v.produto_id AND x.ativo = 1), 0) AS estoque_produto
    FROM variacoes v JOIN produtos p ON p.id = v.produto_id
    WHERE v.id = ?
  `).get(p.variacao_id);
  if (!v) return { ok: false, erro: 'Variação não encontrada.' };

  const tipo = p.tipo;
  const qtd = Number(p.qtd);
  if (!['entrada', 'saida', 'ajuste'].includes(tipo)) return { ok: false, erro: 'Tipo inválido.' };
  if (!Number.isFinite(qtd) || qtd < 0 || (tipo !== 'ajuste' && qtd <= 0)) {
    return { ok: false, erro: 'Quantidade inválida.' };
  }

  // Local do movimento, resolvido ANTES do calculo: saida e ajuste precisam do
  // saldo daquele local para validar. Entrada sem local cai no almoxarifado.
  const alvo = Number(p.estoque_id) > 0
    ? db.prepare('SELECT * FROM estoques WHERE id=? AND ativo=1').get(Number(p.estoque_id))
    : estoques.principal(db);
  if (!alvo) return { ok: false, erro: 'Estoque nao encontrado.' };
  const alvoId = alvo.id;
  const saldoLocal = arred(estoques.saldo(db, alvoId, v.id));

  let novoEstoque, qtdMovimento;
  if (tipo === 'entrada') { novoEstoque = arred(v.estoque + qtd); qtdMovimento = qtd; }
  else if (tipo === 'saida') {
    // A peca sai DAQUELE local: o limite e o saldo de la, nao o total geral.
    if (qtd > saldoLocal) {
      return { ok: false, erro: `Estoque insuficiente em ${alvo.nome} (disponivel: ${saldoLocal}).` };
    }
    novoEstoque = arred(v.estoque - qtd); qtdMovimento = -qtd;
  } else { // ajuste: a contagem informada e a DAQUELE local
    qtdMovimento = arred(qtd - saldoLocal);
    if (qtdMovimento === 0) return { ok: false, erro: `O saldo em ${alvo.nome} ja e esse valor.` };
    novoEstoque = arred(v.estoque + qtdMovimento);
    if (novoEstoque < 0) return { ok: false, erro: 'O ajuste deixaria o total geral negativo.' };
  }

  db.exec('BEGIN');
  try {
    db.prepare('UPDATE variacoes SET estoque=? WHERE id=?').run(novoEstoque, v.id);
    db.prepare(`
      INSERT INTO movimentos_estoque (variacao_id, tipo, qtd, custo_unit, motivo, usuario_id, estoque_id)
      VALUES (?,?,?,?,?,?,?)
    `).run(v.id, tipo, qtdMovimento, p.custo_unit || null, p.motivo || null, quem ? quem.id : null, alvoId);
    estoques.aplicar(db, alvoId, v.id, qtdMovimento);

    // custo médio ponderado do produto (apenas em entradas com custo informado)
    const custoUnit = Number(p.custo_unit) || 0;
    if (tipo === 'entrada' && custoUnit > 0) {
      const atual = v.estoque_produto;
      const custoMedio = atual + qtd > 0
        ? ((atual * v.preco_custo) + (qtd * custoUnit)) / (atual + qtd)
        : custoUnit;
      db.prepare('UPDATE produtos SET preco_custo=? WHERE id=?')
        .run(Math.round(custoMedio * 100) / 100, v.produto_id);
    }
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; }

  auditar(db, quem, `estoque_${tipo}`, `variação #${v.id} em ${alvo.nome}: ${qtdMovimento > 0 ? '+' : ''}${qtdMovimento}`);
  return { ok: true, estoque: novoEstoque, estoque_local: arred(saldoLocal + qtdMovimento), local: alvo.nome };
}

function kardex(db, p) {
  // Historico INTEGRAL: sem limite de linhas. Os filtros so restringem, nunca cortam.
  p = p || {};
  const where = ['1=1']; const params = [];
  if (p.produto_id) { where.push('v.produto_id = ?'); params.push(p.produto_id); }
  if (p.estoque_id) { where.push('m.estoque_id = ?'); params.push(p.estoque_id); }
  if (p.tipo) { where.push('m.tipo = ?'); params.push(p.tipo); }
  const limpa = (s, fim) => { const t = String(s).replace('T', ' ');
    return t.length <= 10 ? t + (fim ? ' 23:59:59' : ' 00:00:00') : (t.length === 16 ? t + (fim ? ':59' : ':00') : t); };
  if (p.de) { where.push('m.criado_em >= ?'); params.push(limpa(p.de, false)); }
  if (p.ate) { where.push('m.criado_em <= ?'); params.push(limpa(p.ate, true)); }
  const linhas = db.prepare(`
    SELECT m.id, m.tipo, m.qtd, m.custo_unit, m.motivo, m.criado_em, m.estoque_id,
           es.nome AS local,
           v.cor, v.tamanho, v.codigo_barras,
           pr.nome AS produto, pr.referencia, u.nome AS usuario
    FROM movimentos_estoque m
    JOIN variacoes v ON v.id = m.variacao_id
    JOIN produtos pr ON pr.id = v.produto_id
    LEFT JOIN usuarios u ON u.id = m.usuario_id
    LEFT JOIN estoques es ON es.id = m.estoque_id
    WHERE ${where.join(' AND ')}
    ORDER BY m.id DESC
  `).all(...params);
  return { ok: true, movimentos: linhas, total: linhas.length };
}

function reposicao(db) {
  // Alerta por variação: usa mínimo da variação se definido, senão herda o mínimo do produto
  const linhas = db.prepare(`
    SELECT p.id AS produto_id, p.nome, p.referencia, c.nome AS categoria,
           v.id AS variacao_id, v.cor, v.tamanho, v.estoque,
           CASE WHEN v.estoque_minimo > 0 THEN v.estoque_minimo ELSE p.estoque_minimo END AS minimo_efetivo
    FROM variacoes v
    JOIN produtos p ON p.id = v.produto_id
    LEFT JOIN categorias c ON c.id = p.categoria_id
    WHERE p.ativo = 1 AND v.ativo = 1
      AND (v.estoque_minimo > 0 OR p.estoque_minimo > 0)
      AND v.estoque <= CASE WHEN v.estoque_minimo > 0 THEN v.estoque_minimo ELSE p.estoque_minimo END
    ORDER BY (CASE WHEN v.estoque_minimo > 0 THEN v.estoque_minimo ELSE p.estoque_minimo END - v.estoque) DESC,
             p.nome, v.cor, v.tamanho
  `).all();
  return { ok: true, produtos: linhas };
}

// Lista completo do estoque para exportação (PDF/Excel)
// `filtro` opcional (v3.32.0): mesma regra da tela — ver core/filtro-estoque.js.
// Os totais são do que foi filtrado, para o rodapé do PDF/Excel bater.
function listarCompleto(db, filtro) {
  const todas = db.prepare(`
    SELECT p.id AS produto_id, p.nome, p.referencia,
           COALESCE(c.nome,'Sem categoria') AS categoria,
           v.id AS variacao_id, v.cor, v.tamanho, v.codigo_barras,
           v.estoque, p.preco_custo, p.preco_venda,
           COALESCE(v.foto, p.foto) AS foto,
           COALESCE(p.consignado,0) AS consignado,
           p.fornecedor_id,
           COALESCE(fo.nome,'') AS fornecedor
    FROM variacoes v
    JOIN produtos p ON p.id = v.produto_id
    LEFT JOIN categorias c ON c.id = p.categoria_id
    LEFT JOIN fornecedores fo ON fo.id = p.fornecedor_id
    WHERE v.ativo = 1 AND p.ativo = 1
    ORDER BY p.nome, v.cor, v.tamanho
  `).all();
  const linhas = filtrarEstoque(todas, filtro);
  const forn = filtro && Number(filtro.fornecedor_id)
    ? (todas.find(l => Number(l.fornecedor_id) === Number(filtro.fornecedor_id)) || {}).fornecedor : '';
  const descricao = descreverFiltro(filtro, forn);
  const totalPecas = linhas.reduce((a, l) => a + (l.estoque || 0), 0);
  const totalCusto = linhas.reduce((a, l) => a + (l.estoque || 0) * (l.preco_custo || 0), 0);
  const totalVenda = linhas.reduce((a, l) => a + (l.estoque || 0) * (l.preco_venda || 0), 0);
  return { ok: true, variacoes: linhas, totalPecas, descricao, filtrado: filtroAtivo(filtro),
    totalCusto: Math.round(totalCusto * 100) / 100,
    totalVenda: Math.round(totalVenda * 100) / 100 };
}

export { buscarVariacoes, movimentar, kardex, reposicao, listarCompleto };