# Manual do Usuário — Salgueiro Gestão

**Sistema de gestão para loja de roupas**
Versão 3.25.25 · ML Lopes Design

---

## Sumário

1. [Instalação e primeiro acesso](#1-instalação-e-primeiro-acesso)
2. [Conhecendo a tela](#2-conhecendo-a-tela)
3. [Painel](#3-painel)
4. [PDV — Vendas](#4-pdv--vendas)
5. [Devoluções, trocas e vales](#5-devoluções-trocas-e-vales)
6. [Produtos](#6-produtos)
7. [Categorias](#7-categorias)
8. [Estoque](#8-estoque)
9. [Estoques por local (almoxarifado e loja)](#9-estoques-por-local-almoxarifado-e-loja)
10. [Etiquetas](#10-etiquetas)
11. [Clientes](#11-clientes)
12. [Compras e fornecedores](#12-compras-e-fornecedores)
13. [Financeiro](#13-financeiro)
14. [Relatórios](#14-relatórios)
15. [Ranking](#15-ranking)
16. [Catálogo de produtos](#16-catálogo-de-produtos)
17. [Configurações](#17-configurações)
18. [Usuários e permissões](#18-usuários-e-permissões)
19. [Backup e segurança](#19-backup-e-segurança)
20. [Terminal em rede](#20-terminal-em-rede)
21. [Atualizações](#21-atualizações)
22. [Solução de problemas](#22-solução-de-problemas)

---

## 1. Instalação e primeiro acesso

### Instalando

1. Execute o arquivo **Salgueiro Gestao Setup.exe**
2. Confirme a pasta de instalação (o padrão já é o recomendado)
3. Clique em **Instalar**
4. O Windows pode pedir autorização para liberar a porta de rede — aceite

O instalador cria um atalho na área de trabalho e no menu Iniciar.

### Primeiro acesso

Abra o sistema pelo atalho. Na tela de login, use o usuário administrador fornecido na entrega.

> **Importante:** troque a senha do administrador no primeiro acesso, em Configurações → Usuários.

### Onde ficam seus dados

O banco de dados, os backups e o ícone personalizado ficam em:

```
C:\Users\<seu usuário>\AppData\Roaming\SalgueiroGestao\dados
```

Essa pasta **nunca é apagada** por atualizações do sistema.

---

## 2. Conhecendo a tela

A tela é dividida em duas partes:

**Menu lateral (esquerda)** — todas as áreas do sistema. O que aparece depende das suas permissões:

| Ícone | Área | Para quê |
|---|---|---|
| 📊 | Painel | Visão geral do negócio |
| 🛒 | PDV — Vendas | Vender, abrir e fechar caixa |
| 👗 | Produtos | Cadastro de peças |
| 🏷️ | Categorias | Organizar os produtos |
| 📦 | Estoque | Entradas, saídas e conferência |
| 🏢 | Estoques (locais) | Onde cada peça está: almoxarifado, loja, WhatsApp |
| 🚚 | Compras | Pedidos a fornecedores |
| 👥 | Clientes | Cadastro e crediário |
| 💰 | Financeiro | Contas a pagar e receber |
| 📈 | Relatórios | Análises de venda e fechamento de evento |
| 🏆 | Ranking | Produtos mais vendidos |
| 📔 | Catálogo | Gera o catálogo da loja em PDF |
| 🎫 | Vales-Troca | Créditos emitidos |
| ⚙️ | Configurações | Ajustes do sistema |

No rodapé do menu aparece o usuário logado, o link **sair** e a versão instalada.

**Área principal (direita)** — o conteúdo da área escolhida.

---

## 3. Painel

É a tela inicial. Mostra:

**Cartões do topo**

- **Vendas de hoje** — total vendido no dia e quantidade de vendas. Se houve devolução, aparece uma linha em âmbar logo abaixo com o valor devolvido.
- **Vendas do mês** — mesmo raciocínio, no acumulado do mês.
- **Lucro bruto do mês** — vendas menos o custo das peças vendidas, já descontando devoluções. Mostra também a margem em %.
- **Estoque a preço de venda** — quanto vale seu estoque se tudo for vendido.

> Vendedores sem permissão financeira veem apenas a **quantidade** de vendas, sem valores.

**Gráfico dos últimos 14 dias** — evolução das vendas por dia.

**Precisa de atenção** — alertas clicáveis: variações abaixo do estoque mínimo, contas vencidas, clientes em atraso, aniversariantes do mês.

**Mais vendidos no mês** — top 5 produtos.

**Panorama rápido** — situação do caixa, crediário em aberto, contas a vencer.

> O Painel não atualiza sozinho. Para recarregar, clique em **📊 Painel** no menu.

---

## 4. PDV — Vendas

### Abrindo o caixa

Ao entrar no PDV sem caixa aberto, o sistema pede o **valor inicial** (o troco que você colocou na gaveta). Informe e confirme.

Enquanto o caixa estiver fechado não é possível vender, devolver ou trocar.

### Lançando produtos

No campo de busca (atalho **F2**):

- **Bipe o código de barras** — a peça entra direto na venda
- **Digite o nome ou a referência** — aparece uma lista para escolher

Cada item lançado aparece na lista com quantidade e valor.

### Mudando a quantidade

A coluna **Qtd** aceita as três formas:

- **Bipar de novo** a mesma peça — soma 1
- **Setinhas ▲▼** do campo — sobe ou desce de 1 em 1
- **Digitar o número** — clique no campo (o valor já vem selecionado), digite por cima e aperte **Enter**

Serve para 3 peças iguais sem precisar bipar três vezes. O total da linha muda enquanto você digita. Se pedir mais do que tem em estoque, o sistema avisa e volta para o máximo disponível.

> Isso vale também para os campos de quantidade da **devolução** e da **troca**.

Para tirar uma peça da venda, clique no **✕** da linha.

### Identificando o cliente

Aperte **F4** e busque pelo nome, CPF ou telefone. Isso é obrigatório para vendas no crediário e necessário para acumular pontos.

Se o cliente pertence a uma categoria com desconto (ex.: "VIP — 10%"), o desconto é aplicado automaticamente.

### Descontos

- **Desconto por item** — na própria linha do produto
- **Desconto geral na venda** — pede justificativa (veja abaixo)
- **Desconto automático à vista** — se configurado, aplica um percentual quando o pagamento é em dinheiro ou PIX (não acumula com desconto de categoria)
- **Desconto de categoria do cliente** — aplicado sozinho quando a cliente é identificada

### Desconto na venda — autorização do administrador

> **A partir da versão 3.10.0, desconto digitado na mão só sai com senha de administrador.**

Quem está no caixa digita o desconto normalmente. Ao finalizar, o sistema pede a autorização:

| Situação | O que o sistema pede |
|---|---|
| Quem opera **já é administrador** | Só a própria senha, para confirmar que é ele no teclado |
| Quem opera **não é administrador** | O **login e a senha** de um administrador — chame quem pode liberar |

Nos dois casos é obrigatório informar o **motivo** (peça com defeito, cliente antiga, fechamento de evento).

**O nome de quem autorizou vem do cadastro**, não de um campo digitado. Assim ninguém assina no lugar de outra pessoa.

> A autorização vale por **5 minutos** e serve para **uma venda só**. Se o sistema for reiniciado no meio, é preciso pedir de novo — é o comportamento seguro.

**O que continua livre, sem pedir nada a ninguém:**

- **Desconto de categoria do cliente** — quando a cliente identificada pertence a uma categoria com percentual, o PDV aplica sozinho
- **Desconto automático à vista** — quando configurado, entra sozinho no pagamento em dinheiro ou PIX

Só o que **passa** desses dois é que precisa de administrador.

**Onde isso aparece depois:** Relatórios → Evento / Pós-venda → seção **🏷️ Descontos no fechamento**, com a venda, a data, o cliente, quem lançou, quem autorizou, o motivo e o valor.

### Finalizando (F10)

Escolha a forma de pagamento:

| Forma | Observação |
|---|---|
| Dinheiro | Informe o valor recebido; o sistema calcula o troco |
| PIX | — |
| Cartão Débito | — |
| Cartão Crédito | Informe o número de parcelas |
| Crediário | Exige cliente identificado; gera as parcelas |
| Vale-troca | Digite o código VT-XXXXXX; o saldo é abatido |
| Cortesia (brinde) | A peça é dada de graça. Exige informar quem autorizou e para quem foi |

É possível **dividir o pagamento** entre várias formas na mesma venda.

**O cupom sai sozinho.** Ao confirmar a venda, o comprovante não fiscal é impresso na hora, sem ninguém clicar em nada. Isso existe para o cliente nunca sair sem o comprovante — é com ele que se faz troca depois.

| Onde a venda foi feita | O que acontece ao confirmar |
|---|---|
| Computador principal, com impressora de cupom configurada | O cupom sai direto na térmica |
| Aparelho pela rede (outro computador, tablet, celular) | A janela de impressão do aparelho abre sozinha |
| Computador principal **sem** impressora configurada | O sistema pergunta se quer imprimir, como antes |

Depois de imprimir aparece o aviso **Venda concluída**, com o botão **Imprimir de novo** para a segunda via. **Fechar** só fecha o aviso — a venda já está gravada.

> A impressora do cupom é escolhida em **Configurações → 🖨️ Impressoras**.

### Cortesia (brinde)

Use quando a peça vai sair sem o cliente pagar — brinde para influenciador, presente
para um parceiro, cortesia autorizada pelo dono.

1. Finalize a venda normalmente (**F10**)
2. Em forma de pagamento, escolha **Cortesia (brinde)**
3. Aparecem dois campos **obrigatórios**:
   - **Autorizado por** — quem liberou o brinde
   - **Para quem foi** — quem recebeu
4. Confirme

Sem preencher os dois campos o sistema **não deixa fechar a venda**. Isso existe de
propósito: cortesia sem responsável vira buraco no estoque.

**O que acontece por trás:**

- A venda entra com **valor zero** — não conta como faturamento e não mexe no caixa
- A **peça sai do estoque normalmente**, como em qualquer venda
- **Não há taxa de maquininha**, porque nada foi cobrado
- Se a peça for **consignada**, o fornecedor recebe **só o custo da peça** — não há
  fatia de lucro, porque não houve venda. Esse custo sai do seu bolso (desde a 3.42.0).

> Você pode dar cortesia só de uma parte da venda: coloque a Cortesia como uma das
> formas de pagamento e o restante em dinheiro, cartão ou PIX.

Todas as cortesias aparecem no **Relatório de Evento**. O cartão **Total em cortesias**
e a linha do fechamento mostram **quanto custou de verdade para a loja** (pelo preço de
custo), não o preço de venda. A cortesia nunca entra no faturamento bruto.

As cortesias de peça consignada têm seção própria, **🎁 Cortesias de consignado**: a peça,
o fornecedor, para quem foi, quem autorizou e o **custo, que é o valor a repassar**. Esse
valor já entra na comissão do fornecedor e na prestação de contas dele.

### Consultar preço (F3)

Abre uma busca que mostra preço e estoque **sem lançar nada na venda**. Útil quando o cliente só quer saber o valor.

### Sangria e suprimento

- **Sangria** — retirada de dinheiro do caixa (ex.: levar ao banco)
- **Suprimento** — entrada de dinheiro no caixa (ex.: reforço de troco)

Ambos ficam registrados e entram no fechamento.

### Histórico de vendas

Botão **Histórico** — lista as vendas com filtro por período e busca. Em cada linha você pode:

- **🖨️ Reimprimir** o cupom
- **↩️ Devolver**
- **🔄 Troca**

O status aparece como uma etiqueta colorida: **ok**, **dev. parcial**, **devolvida** ou **cancelada**.

### Cancelar uma venda

No botão **Vendas**, escolha **Cancelar** na linha desejada e informe o motivo.

> **Cancelar** é diferente de **devolver**. Cancelar anula a venda por completo (ela sai dos relatórios e do Painel) e devolve as peças ao estoque. Use quando a venda foi lançada errada. Para o cliente que comprou e depois trouxe a peça de volta, use **Devolver**.

O cancelamento também desfaz os **pontos** da cliente: tira os que ela ganhou na compra e devolve os que ela usou.

**Quando o sistema NÃO deixa cancelar** (e o porquê):

| Situação | Por quê | O que fazer |
|---|---|---|
| A venda já teve devolução ou troca | Parte das peças já voltou; cancelar devolveria o estoque em dobro | Use **Devolver** nas peças que restam |
| A venda foi paga com vale-troca | O vale não tem como ser recarregado com segurança | Use **Devolver** (gera um vale novo) |
| O repasse de uma peça consignada já foi pago ao fornecedor | O dinheiro já saiu da loja | Use **Devolver** |

### Fechando o caixa

Clique em **Fechar caixa**. O sistema mostra o esperado por forma de pagamento. Informe quanto há de dinheiro na gaveta — ele calcula a diferença (sobra ou falta) e registra o fechamento.

---

### Vender pelo preço de custo

Serve para quando a peça sai sem lucro: compra de funcionária, permuta com
fornecedor, queima de estoque. A peça sai pelo **preço de custo cadastrado no
produto** — o que a loja pagou por ela.

**Como fazer**

1. Coloque as peças no carrinho normalmente
2. Clique em **🏷️ Preço de custo** na barra de cima (ou aperte **F8**)
3. O sistema mostra quanto é a tabela, quanto é o custo e **quanto a loja
   está abrindo mão**
4. Um administrador confirma com a senha e escreve o **motivo**
5. Confira o carrinho: cada peça aparece com o preço de tabela riscado e o
   custo embaixo
6. Finalize a venda normalmente

Para desligar, clique no botão de novo — ele fica escrito
**A PREÇO DE CUSTO — desligar** enquanto o modo está ativo.

> **Nesta venda não existe desconto nenhum.** Nem o da categoria do cliente,
> nem o automático do dinheiro, nem digitado na mão. O custo já é o piso: dar
> desconto em cima dele faria a loja vender por menos do que pagou.

**O que o sistema faz por trás**

O preço é lido do cadastro do produto **na hora de gravar a venda**, não do
que está na tela. Isso vale inclusive para os terminais em rede — ninguém
consegue inventar um preço.

Peça **sem preço de custo cadastrado** não entra: o sistema recusa a venda e
diz o nome das peças que faltam. Se ele deixasse passar, a peça sairia de
graça sem ninguém perceber.

**Peça de fornecedor (consignada)**

Pode sair a preço de custo. Como não houve lucro, **o fornecedor recebe de
volta exatamente o custo da peça** e a loja fica com R$ 0,00. O fornecedor não
perde nada — quem abre mão da margem é a loja, que é justamente o que "vender
a preço de custo" significa.

**Onde conferir depois**

Em **📈 Relatórios → Evento**, na seção **🏷️ Vendas a preço de custo**: cada
venda com o cliente, quem lançou, quem autorizou, o motivo, o valor de tabela,
o que foi cobrado e a margem aberta mão. Também sai no Excel, em aba própria.

---

## 5. Devoluções, trocas e vales

### Devolução

Cliente traz a peça e quer o dinheiro de volta.

1. **Vendas** ou **Histórico** → **↩ Devolver** na venda
2. Marque a quantidade que voltou de cada peça
3. Escolha o reembolso:
   - **Dinheiro** — sai do caixa
   - **Estorno/cartão** — registra o estorno
   - **Vale-troca** — gera crédito para uso futuro
4. Informe o motivo (opcional) e confirme

As peças voltam ao estoque automaticamente. Se a venda teve desconto geral, o valor devolvido é calculado proporcionalmente.

O que acontece por trás da devolução:

- a peça volta para o estoque **da loja onde foi vendida** (não para o almoxarifado);
- peça **consignada** devolvida sai do repasse do fornecedor, porque ele não vai receber por uma peça que voltou para a arara;
- os **pontos** que a cliente ganhou saem na mesma proporção do que foi devolvido (nunca deixando o saldo negativo).

### Troca

Cliente traz uma peça e leva outra no lugar. **Qualquer pessoa que opera o PDV pode fazer troca** — vendedor, caixa ou gerente. Não precisa chamar o administrador.

#### Onde fica o botão

Na barra de cima do PDV existe o botão **🔄 Troca** (atalho **F6**). Ele também continua aparecendo em **Vendas do caixa** e no **Histórico**, na linha de cada venda.

#### Passo a passo

1. No PDV, clique em **🔄 Troca** (ou aperte **F6**)
2. **Encontre a venda de origem.** A tela já abre mostrando as vendas de **hoje**. Bipe o cupom, digite o número da venda ou o nome da cliente. Se a compra foi em outro dia, mude as datas **De** e **Até**.
3. Clique em **🔄 Trocar** na linha da venda
4. **Lado esquerdo — O que voltou:** informe a quantidade de cada peça devolvida. O **crédito** é calculado sozinho.
5. **Lado direito — O que vai levar:** busque os produtos e adicione ao carrinho.
6. Veja a **diferença** e resolva conforme o caso (tabela abaixo)
7. Escreva o motivo (opcional) e confirme

#### O desconto da compra acompanha a troca

Se a compra original teve desconto — à vista, de categoria de cliente ou autorizado na hora — **o mesmo percentual vale para a peça nova, inteira**. O painel avisa em verde: *"A compra teve 10% de desconto — o mesmo desconto vale para a peça nova"*.

É como devolver o valor cheio e dar o mesmo desconto na peça nova.

Exemplo: peça de **R$ 100** comprada com **10%** de desconto (a cliente pagou **R$ 90**).

| Ela troca por | Preço de tabela | Com o desconto | Crédito | Resultado |
|---|---|---|---|---|
| Outra de R$ 100 | R$ 100 | R$ 90 | R$ 90 | **nada a acertar** |
| Uma de R$ 200 | R$ 200 | R$ 180 | R$ 90 | cliente paga **R$ 90** |
| Uma de R$ 50 | R$ 50 | R$ 45 | R$ 90 | sobram **R$ 45** a favor dela |

> **A loja não perde em nenhum caso.** Em todos eles a loja fica com 90% da tabela da peça que entregou — exatamente a mesma margem da venda original.

O painel mostra as três linhas antes de você confirmar: preço de tabela, desconto herdado e total já com desconto.

> Compra sem desconto continua igual: a peça nova entra pelo preço cheio.
> Peça dada como **cortesia** fica de fora — não houve valor pago, então a peça nova vai pelo preço de tabela.

#### Os três casos

| Situação | O que o sistema faz |
|---|---|
| **Peça nova mais cara** | Abre o campo de pagamento com o valor já preenchido (já com o desconto herdado). Escolha Dinheiro, PIX, Débito ou Crédito. Não deixa confirmar com valor a menos. |
| **Mesmo valor** | Avisa "nada a acertar". É só confirmar. |
| **Peça nova mais barata** | Você escolhe o que fazer com a diferença a favor da cliente (opções abaixo). |

#### O que fazer com a diferença a favor da cliente

| Opção | O que acontece |
|---|---|
| 🎫 **Vale-troca** | Gera um código com validade para a cliente usar depois. O caixa não é mexido. |
| 💵 **Devolver em dinheiro** | Sai da gaveta agora. Entra como sangria no fechamento do caixa. |
| 💳 **Estornar no cartão** | Fica só o registro no sistema. **O estorno em si você faz na maquininha.** |
| — **Nada** | A cliente abre mão da diferença. A troca fecha sem devolver nada. |

O texto embaixo da opção escolhida explica em uma linha o que vai acontecer, antes de você confirmar.

#### O que acontece por trás

Tudo entra numa **única operação**, que só é gravada se der certo do começo ao fim:

- a peça que voltou **entra no estoque** (total e no estoque do local da loja)
- a peça que a cliente levou **sai do estoque** (total e local)
- é criada uma **nova venda** com o crédito da troca abatendo o valor
- se você escolheu vale, ele é emitido; se escolheu dinheiro, sai a sangria do caixa

> Precisa de **caixa aberto** para fazer troca. Sem caixa aberto o sistema recusa.

### Vales-troca

Um vale é um crédito com código **VT-XXXXXX**.

**Como surge:** de uma devolução com reembolso em vale, ou da diferença a favor da cliente numa troca.

#### O vale sai impresso

Assim que o vale é gerado, o sistema **imprime sozinho** na impressora de cupom — a mesma do comprovante de venda. O papel traz:

- o **código** em destaque
- o **valor**
- até quando é **válido**
- a venda de origem e o nome da cliente
- a explicação de como usar

Entregue o papel à cliente. Se a impressão falhar ou você quiser outra via na hora, o botão **🖨️ Imprimir o vale** fica no próprio aviso.

> Não é preciso mais anotar o código nem pedir para a cliente tirar foto.
> Em terminal na rede, abre a janela de impressão do navegador.

#### Segunda via

A cliente perdeu o papel? Menu **🎫 Vales-Troca** → botão **🖨️ 2ª via** na linha do vale.

> A segunda via sai com o **saldo atual**, não com o valor original. Se o vale era de R$ 150 e ela já usou R$ 50, a 2ª via mostra R$ 100 — o que ela realmente tem para gastar.

**Como usar:** no PDV, ao finalizar a venda, escolha **Vale-troca** como forma de pagamento e digite o código. O sistema mostra o saldo disponível e abate do total. Se sobrar saldo, o vale continua válido.

**Validade:** todo vale nasce com prazo. O padrão é **90 dias** e você muda em **Configurações → PDV**. Depois do vencimento o sistema recusa o código e explica em que dia venceu. Colocando **0** dias, os vales passam a ser emitidos sem vencimento.

> Mudar a validade vale para os vales emitidos **daqui em diante**. Os que já existem mantêm a data que receberam.

**Onde consultar:** menu **🎫 Vales-Troca** — lista todos com valor total, quanto já foi usado, saldo, situação e **até quando vale**. Vale vencido aparece esmaecido, marcado como *vencido*.

---

## 6. Produtos

### Cadastrando

**Produtos** → **+ Novo produto**

**Dados principais:**

- **Nome** (obrigatório)
- **Referência** — seu código interno
- **Categoria**
- **Preço de custo** — quanto você pagou (visível só para quem tem permissão)
- **Preço de venda** (obrigatório)
- **Mínimo padrão** — quando o estoque chegar nesse número, o Painel avisa
- **Foto** — opcional, ajuda a identificar a peça

**Grade — cores e tamanhos:**

Cada linha é uma variação (uma combinação de cor e tamanho). Informe:

| Campo | O que é |
|---|---|
| 📷 Foto | Foto específica desta variação. Clique no ícone para escolher. Útil quando a peça tem cores diferentes |
| Cor | Ex.: Preto. Deixe "Única" se a peça não tem variação de cor |
| Tamanho | Ex.: M. Deixe "U" se é tamanho único |
| Estoque inicial | Quantas peças você tem agora |
| Mínimo | Alerta específico desta variação (se vazio, usa o mínimo do produto) |
| Código de barras | Deixe vazio para o sistema gerar automaticamente |

Use **+ Variação** para adicionar mais linhas e o **✕** para remover.

> Os campos de quantidade começam vazios, com um "0" cinza como dica. Deixar em branco significa zero.

**Peça sem variação de cor ou tamanho:** deixe **Cor** e **Tamanho** em branco e preencha só a quantidade. O sistema cria a variação como **Única / U** com o estoque que você digitou, já lançado no Almoxarifado Central.

> Até a versão 3.5.1 esse caso perdia a quantidade: o produto nascia zerado e era preciso dar entrada pelo módulo Estoque. Corrigido na 3.5.2.

**Ampliar fotos:** passe o mouse sobre qualquer miniatura para ver uma pré-visualização. Clique para abrir em tela cheia. Para trocar a foto de uma variação, clique na miniatura dela — o seletor de arquivos abre. O **✕** que aparece no canto remove a foto.

**Produto consignado:** marque a caixa **🤝 Produto consignado** se a peça é de um fornecedor e você repassa uma parte da venda. Informe o fornecedor e o percentual dele — a cada venda o repasse fica registrado para o acerto.

### Editando

Clique no botão de editar na linha do produto. O campo **Estoque** fica bloqueado na edição — ajustes de quantidade devem ser feitos pela tela **Estoque**, para manter o histórico.

### Duplicar um produto

Serve para cadastrar uma peça parecida com uma que já existe: mesma modelagem em outra estampa, mesma coleção em outra cor.

1. Na linha do produto, clique em **Duplicar**
2. O cadastro abre **já preenchido** com os dados da peça original
3. Ajuste o que muda — nome, referência, preço
4. Salvar

**O que vem junto:** nome (com "(cópia)" no fim), categoria, preços, mínimo, consignação, foto do produto, e toda a grade de cor e tamanho com as fotos das variações.

**O que não vem:** o **estoque começa zerado** e cada variação ganha um **código de barras novo** — dois produtos nunca podem dividir o mesmo código.

> Nada é gravado até você clicar em salvar. Se abrir por engano, é só fechar.
> A referência vem em branco de propósito, para você não ficar com duas peças iguais na busca.

### Duplicar uma variação

Dentro do cadastro, na grade de cor e tamanho, cada linha tem um botão de **duplicar**, no canto direito da linha.

Clique nele e a linha é copiada logo abaixo, já com a **cor**, o **mínimo** e a **foto** — o cursor vai direto para o campo Tamanho, que é quase sempre o que muda. Serve para cadastrar P, M, G e GG da mesma cor sem redigitar tudo.

A cópia nasce com estoque vazio e ganha código de barras próprio ao salvar.

### Achar só as peças consignadas

Ao lado do filtro de categorias existe um segundo filtro:

| Opção | O que mostra |
|---|---|
| **Consignados e próprios** | Tudo (é como o sistema abre) |
| **🤝 Somente consignados** | Só as peças de fornecedor em consignação |
| **🏪 Somente da loja** | Só as peças que são suas |

Serve para quando você precisa **editar as peças de um fornecedor** — mexer no preço, corrigir a fatia combinada, conferir o cadastro — sem ter que procurá-las no meio de centenas de peças próprias.

Na lista, cada peça consignada mostra embaixo do nome de quem ela é e qual a fatia combinada:

> 🤝 Consignado · Flor de Sal · 65% do lucro

O filtro funciona junto com a busca e com a categoria. Buscar "croped" com o filtro em "somente consignados" traz só os cropeds consignados.

### Exportar lista

Botão **📋 Exportar lista**. Um formulário permite escolher:

- **Categoria** — todas ou uma específica
- **Estoque** — todos, só com estoque, ou só sem estoque
- **Colunas** — referência, categoria, cor/tamanho, código de barras, estoque, custo, preço de venda, total, e uma coluna em branco **"Conferido"** para marcar à mão
- **Organização** — agrupado por categoria (com subtotais) ou lista alfabética
- **Formato** — PDF (abre para imprimir) ou Excel

---

## 7. Categorias

Organizam os produtos (ex.: Blusas, Calças, Vestidos). Servem para filtrar telas, agrupar relatórios e organizar a lista de conferência.

**Categorias** → **+ Nova categoria** → nome → salvar.

Ao excluir, a categoria é apenas desativada — o histórico é preservado. Se você criar depois uma categoria com o mesmo nome, o sistema reativa a antiga.

---

## 8. Estoque

Três abas:

### Quem pode mexer no estoque

> **A partir da versão 3.8.0, alterar a quantidade em estoque é só do administrador.**

A tela continua aberta para todo mundo que tem permissão de ver estoque — o que mudou é quem pode mudar o número.

| Ação | Quem faz |
|---|---|
| Consultar saldo, bipar código, ver histórico, imprimir balanço | Qualquer pessoa com permissão de ver estoque |
| Entrada de mercadoria | Só administrador |
| Saída manual | Só administrador |
| Ajuste de inventário | Só administrador |
| Transferir peças entre estoques | Só administrador |
| Criar ou editar um local de estoque | Só administrador |

**Vender continua igual para todo mundo.** A venda baixa o estoque sozinha, e devolução, troca e recebimento de compra também mexem no estoque normalmente. A trava vale só para quem digita a quantidade na mão.

Por que existe: o número do estoque é a base do balanço, do relatório de conciliação e do valor do que a loja tem em mercadoria. Um ajuste errado feito no meio do movimento não deixa rastro fácil de desfazer.

Quem não é administrador vê um aviso 🔒 no lugar dos botões, em vez de clicar e receber erro.

### Movimentar

Busque a peça (bipe ou digite) e registre:

- **Entrada** — chegou mercadoria
- **Saída** — perda, doação, uso próprio
- **Ajuste** — correção após contagem física

Sempre informe o motivo. Toda movimentação fica registrada com data, usuário e motivo.

> Se você não é administrador, esta aba mostra o saldo mas não mostra os três botões.

### Histórico (Kardex)

Todas as movimentações de uma peça em ordem cronológica: vendas, entradas, devoluções, ajustes. Use para investigar diferenças de estoque.

### Reposição

Lista as variações que estão **no ou abaixo do estoque mínimo**, ordenadas pela urgência. É a sua lista de compras.

O sistema usa o mínimo específico da variação; se ela não tiver um, usa o mínimo do produto.

### Exportar

Os botões **📄 Exportar PDF** e **📊 Exportar Excel** no topo geram um relatório completo do estoque com valores de custo e venda.

---

## 9. Estoques por local (almoxarifado e loja)

Menu **🏢 Estoques (locais)**.

A tela **Estoque** (a anterior) responde *"quantas peças eu tenho no total?"*.
Esta responde *"**onde** essas peças estão?"*.

### A ideia em uma frase

O total do Salgueiro é sempre a soma de todos os locais.

Se você tem 18 camisas no total e desceu 4 para a loja, ficam 14 no almoxarifado e
4 na loja — 14 + 4 = 18. **Transferir não cria nem destrói peça, só muda de lugar.**

| O que acontece | Total | Almoxarifado | Loja |
|---|---|---|---|
| Chega mercadoria (compra) | sobe | sobe | igual |
| Desce 10 peças para a loja | **igual** | cai 10 | sobe 10 |
| Vende 1 peça na loja | cai 1 | igual | cai 1 |
| Sobe 3 peças de volta | **igual** | sobe 3 | cai 3 |

### Os cartões do topo

Cada cartão é um local, com o total de peças e quantos tipos diferentes há nele.
Clique num cartão para ver o conteúdo dele embaixo.

O **Almoxarifado Central** vem marcado com a etiqueta `central`. É o depósito
principal e não pode ser apagado.

### Que locais posso ter

| Tipo | Para quê |
|---|---|
| 🏢 Almoxarifado | O depósito central, onde fica o grosso da mercadoria |
| 🏪 Loja | O que está na arara, pronto para vender |
| 🧍 Pessoa | Alguém pegou peças para vender fora |
| 📱 Venda online | Peças separadas para WhatsApp, Instagram etc. |
| 📦 Outro | Qualquer outro caso |

**Toda loja que você cadastrar já nasce com o estoque dela**, vazio.
Para criar os demais, use **+ Novo estoque**.

> Para editar um local, clique nele **com o botão direito**.

### Descer peças para a loja (transferência)

Você escolhe o **produto** e todas as cores e tamanhos dele aparecem de uma vez, com o que há na origem. Digite quanto quer mandar de cada um e transfira.

1. **🏢 Estoques** → **📥 Transferir peças**
2. Confira **De** (origem) e **Para** (destino)
3. No campo **Escolha o produto**, digite o nome, a referência ou bipe o código de barras
4. Clique no produto — a grade abre com todas as variações:

```
VESTIDO LONGO  Ref. R1              [Levar tudo] [Limpar] [✕]
  Cor      Tamanho   Na origem   Transferir
  Preto    G                 0   (sem peças)
  Preto    M                 7   [   7 ]
  Vinho    M                 8   [   3 ]
  Vinho    P                 5   [     ]
```

5. Digite a quantidade em cada linha que quiser mandar
6. Repita a busca para acrescentar **outros produtos** ao mesmo romaneio
7. Escreva a observação (ex.: "descida para a feijoada")
8. **Transferir e gerar romaneio**

| Botão | O que faz |
|---|---|
| **Levar tudo** | Preenche cada linha com o total que há na origem |
| **Limpar** | Zera as quantidades daquele produto |
| **✕** | Tira o produto do romaneio |

A coluna **Total na loja**, ao lado de "Na origem", mostra o total daquela cor e tamanho somando **todos os locais**. Se a peça aparece com 0 na origem mas 5 no total, ela existe — está em outro estoque.

O cabeçalho do produto conta quantas variações ele tem e quantas têm peça na origem escolhida. Serve para conferir de bate-pronto se está faltando alguma.

> **Só entra no romaneio o que você digitou.** Linha em branco é ignorada.
> Variação sem peças na origem aparece esmaecida e não aceita quantidade, mas
> continua na lista — você vê que ela existe.
> Se digitar mais do que existe, o sistema avisa e volta para o máximo disponível.

No rodapé aparece o resumo: quantas peças de quantos produtos vão no romaneio.


### O romaneio

Ao confirmar a transferência, um aviso clicável aparece no canto da tela. Clique
nele para abrir o romaneio na hora. O sistema também abre o **visualizador do romaneio**,
que mostra:

- Número, data e hora
- De onde saiu e para onde foi
- Quem fez
- A lista das peças com código de barras
- Uma coluna **"Conferido"** em branco, para marcar peça por peça na conferência
- Duas assinaturas: **entregue por** e **recebido por**

Na janela do romaneio há dois botões:

- **🖨️ Imprimir** — abre a impressora para imprimir em papel
- **📄 Baixar PDF** — salva o romaneio como arquivo PDF, pronto para mandar pelo **WhatsApp ou e-mail** sem precisar imprimir

Todos os romaneios ficam guardados na parte de baixo da tela. Clique em **📋 Ver**
em qualquer um para abrir o visualizador e imprimir ou baixar o PDF novamente.

O botão **📊 Relatório PDF** (no topo da seção de romaneios) gera um PDF com o
histórico completo de todas as transferências — útil para conferência geral.

### Balanço de um local

Selecione o local no cartão. A tabela mostra, para cada peça:

- Quanto tem **neste estoque**
- Quanto é o **total do Salgueiro** (para comparar)
- O valor de venda

Os botões **🖨️ Imprimir balanço** e **📊 Excel** geram a lista para conferência.
O Excel traz uma coluna **"Conferido"** em branco.

### Quando a peça acaba na loja

Se durante a venda a peça já tiver acabado na loja, o sistema **avisa** que ela
acabou e que é para buscar no Almoxarifado Central — mas **não trava a venda**.
Isso evita parar o atendimento no meio de um evento. Depois você registra a descida
para as contas voltarem a bater.

### Começando a usar

Na primeira vez, **todo o estoque vai para o Almoxarifado Central** e as lojas ficam
zeradas. Isso é de propósito: você faz o balanço do que realmente está na arara e
desce essas peças por romaneio. A partir daí os dois números andam certos.

---

## 10. Etiquetas

As etiquetas são de **60×40mm** (padrão Pimaco TR6040) e trazem o nome da loja, o nome da peça, cor, referência, o tamanho em destaque e o código de barras EAN-13.

**Etiqueta de um produto:** em **Produtos**, clique no botão **🏷️** da linha. Escolha quantas etiquetas de cada variação e o que mostrar (preço, referência, cor/tamanho).

**Etiquetas em lote:** marque as caixinhas dos produtos desejados e clique em **🏷️ Imprimir etiquetas**. Escolha entre um número fixo de cópias por peça ou uma etiqueta para cada unidade em estoque.

> Cor "Única" e tamanho "U" são omitidos automaticamente, deixando a etiqueta limpa para peças sem variação.

---

## 11. Clientes

### Cadastro

**Clientes** → **+ Novo cliente**. Nome, CPF, telefone, e-mail, endereço e data de nascimento.

A data de nascimento alimenta o alerta de aniversariantes do mês no Painel.

### Função / cargo

O cadastro tem o campo **Função / cargo** — almoxarifado, porteiro, financeiro, serviços gerais. Serve para funcionários, sócios e parceiros.

Ao digitar, o campo sugere as funções já usadas. Aceite a sugestão sempre que servir: senão "PORTEIRO", "Porteiro " e "porteiro" viram três coisas diferentes na hora de filtrar.

> **Função não é o mesmo que categoria.** A **categoria** é o segmento da pessoa (Funcionários, Sócio Contribuinte, Rei da Boemia) e define o desconto automático — cada cliente pertence a **uma**. A **função** é a ocupação dela dentro daquele segmento.

### Categorias de clientes

Permitem agrupar clientes e dar **desconto automático** (ex.: "VIP — 10%"). Quando o cliente é identificado no PDV com **F4**, o desconto entra sozinho.

Somente administradores podem criar, editar ou excluir categorias de clientes.

### Crediário

Vendas no crediário geram parcelas vinculadas ao cliente. Na ficha do cliente você vê o que está em aberto e registra os recebimentos.

O Painel avisa sobre clientes em atraso.

### Importar e exportar

Disponível apenas para administradores, permite trazer uma lista de clientes de outro sistema ou exportar a sua base.

---

## 12. Compras e fornecedores

### Fornecedores

Cadastro com nome, CNPJ ou CPF e contato. Necessário para pedidos de compra e para produtos consignados.

### Pedidos de compra

1. **Compras** → novo pedido
2. Escolha o fornecedor
3. Adicione os produtos e as quantidades
4. Salve

Quando a mercadoria chegar, use **Receber** — o estoque é atualizado automaticamente e a conta a pagar é gerada no Financeiro.

Pedidos podem ser cancelados enquanto não recebidos.

---

## 13. Financeiro

### Contas

Lançamentos a **pagar** e a **receber**, com vencimento, categoria e situação. Use **Baixar** para marcar como pago.

Contas vencidas aparecem como alerta no Painel.

### Fluxo do mês

Resumo do mês: entradas (vendas, já descontando devoluções), saídas e o resultado. Mostra também o custo das mercadorias vendidas.

### Consignados

Acompanha as peças de terceiros vendidas e quanto você deve repassar a cada fornecedor. O botão **Acertar** registra o pagamento do repasse.

---

## 14. Relatórios

### Vendas

Escolha o período. Traz o total vendido, número de vendas, ticket médio, e as quebras por dia, por vendedor e por forma de pagamento. Devoluções já são descontadas.

### Por loja

O mesmo relatório completo do Evento, mas por loja: você escolhe **uma ou mais lojas** e o período (data e hora de abertura até data e hora de fechamento).

1. Em **Lojas**, marque as lojas que quer ver. Pode marcar quantas quiser.
2. Informe a abertura e o fechamento e toque em **Gerar relatório**.
3. Com **uma** loja, o relatório é só dela. Com **duas ou mais**, todos os números são a **soma** das lojas marcadas, e aparece o quadro **Soma das lojas selecionadas** com vendas, peças e faturamento de cada uma e o total.

A tabela de abertura e fechamento dos caixas mostra de qual loja é cada caixa. O **Excel** traz a aba *Total por loja* quando há mais de uma loja.

A opção **📊 Comparativo entre lojas** mostra as lojas lado a lado, sem somar. Ela é uma visão à parte: marcar o comparativo desmarca as lojas, e marcar uma loja desmarca o comparativo.

> Desde a 3.43.0. Antes só dava para escolher uma loja por vez.

> **Conta no fim da lista de produtos (desde a 3.43.1):** valor de tabela, menos cortesias e descontos, mais frete e mais a taxa da maquininha das vendas a preço de custo, dá o faturamento bruto do topo. Se aparecer um aviso vermelho com valor que sobrou, avise o suporte.

### Mais vendidos

Os produtos em ordem de peças vendidas no período (líquido de devoluções; troca não conta), com a receita e a coluna de cada loja.

Embaixo do nome de cada produto aparecem as **cores e tamanhos** que saíram e quantas peças de cada — por exemplo *Branca · M 27*, *Preta · G 18* —, da que mais vendeu para a que menos vendeu. Serve para saber o que repor. A soma das etiquetas é sempre o total de peças do produto. Produto sem cor e tamanho (cor "Única", tamanho "U") não mostra etiqueta. O **Exportar CSV** traz a mesma informação na coluna *Cor e tamanho (peças)*.

A seção **🏆 Mais vendidos** do Relatório de Evento mostra as cores e tamanhos do mesmo jeito (desde a 3.42.1).

### Consignados

Vendas de peças consignadas por fornecedor, com o valor do repasse.

### Curva ABC

Classifica os produtos por participação no faturamento:

- **Classe A** — os poucos produtos que representam a maior parte do faturamento
- **Classe B** — participação intermediária
- **Classe C** — muitos produtos com pouca representatividade

Use para decidir onde concentrar compras e espaço na loja.

### Peças paradas

Produtos sem venda no período escolhido. Candidatos a promoção ou liquidação.

### 🎪 Evento / Pós-venda

Este é o fechamento de um evento — a feijoada, o sábado de samba, o dia de venda.

**Por que é diferente dos outros relatórios:** a loja abre num dia e fecha no outro.
Um evento que começa sábado às 20h e termina domingo às 4h da manhã não cabe num
relatório "por dia". Por isso aqui o período é por **data E hora**.

**Como usar:**

1. **Início** e **Fim** — informe data e hora. O botão **Sáb 20h → Dom 4h** já
   preenche o formato mais comum
2. **Pix recebido** — escolha se o Pix do evento entrou **na chave** (sem taxa) ou
   **na maquininha** (0,49%)
3. Marque quais **dados entram no relatório** (veja abaixo)
4. **Gerar relatório**

**O que você pode incluir:**

| Seção | O que mostra |
|---|---|
| Resumo do evento | Os cartões e o fechamento com o líquido a receber |
| Produtos vendidos | Lista de tudo que saiu, com a quantidade de cada peça |
| Lista de vendas | Cada venda, com cliente, forma de pagamento e taxa |
| Itens de cada venda | Os produtos dentro de cada venda (já vêm abertos) |
| Formas de pagamento e taxas | Quanto entrou por forma e quanto a maquininha cobrou |
| Comissão de consignados | Quanto pagar a cada fornecedor |
| Cortesias (brindes) | O que foi dado, para quem, quem autorizou e o custo |
| Cortesias de consignado | Peças de fornecedor dadas como brinde — o fornecedor recebe só o custo |
| Descontos no fechamento | Todo desconto dado no total da venda, com a origem |
| Mais vendidos | Ranking de produtos do evento, com as cores e tamanhos vendidos de cada um |
| Por vendedor(a) / Por categoria | Quebras extras |

**O fechamento** segue esta conta, de cima para baixo:

```
   Faturamento bruto
(–) Devoluções
=   Faturamento líquido
(–) Taxas da maquininha
(–) Comissão de consignados
=   LÍQUIDO A RECEBER
```

**Taxas usadas** — configuráveis em **Configurações → PDV** desde a versão 3.12.0. Já vêm preenchidas com as da Mercado Pago Smart 2:

| Forma | Taxa padrão |
|---|---|
| Pix na chave | 0% |
| Pix na maquininha | 0,49% |
| Débito | 0,99% |
| Crédito à vista | 3,05% |
| Crédito 2x a 6x | 3,25% |

> A taxa é calculada **por transação** e arredondada em cada uma, como a operadora cobra. Por isso a soma das taxas do relatório pode diferir de centavos de um cálculo feito sobre o total do dia — o do relatório é o correto.

**Exportar:** **🖨️ Imprimir / PDF** (na janela de impressão escolha "Salvar como
PDF" para enviar por WhatsApp) e **📊 Excel**, que gera uma aba para cada seção.

#### Desconto na peça consignada

Quando a venda fecha com desconto, **os dois lados absorvem a sua parte**. A conta é:

```
Valor da venda JÁ COM O DESCONTO
(–) Custo da peça
=   Lucro
     → a fatia combinada vai para o fornecedor
     → o resto fica com a loja
```

Exemplo: croped de R$ 80, custo R$ 33, fornecedor com 65% do lucro. Venda fechada com 10% de desconto:

| | Sem desconto | Com 10% |
|---|---|---|
| Valor da peça | R$ 80,00 | R$ 72,00 |
| (–) Custo | R$ 33,00 | R$ 33,00 |
| = Lucro | R$ 47,00 | R$ 39,00 |
| Fornecedor (65%) | R$ 63,55 | R$ 58,35 |
| Loja (35%) | R$ 16,45 | R$ 13,65 |

Dos R$ 8,00 de desconto, R$ 5,20 saíram do fornecedor e R$ 2,80 da loja — a mesma proporção do acerto.

O relatório mostra, por fornecedor, o **valor de tabela**, o **desconto** e o **recebido**, para você conferir.

> **A cortesia não entra nessa regra.** Quem dá o brinde é a loja. Desde a 3.42.0 o fornecedor recebe **só o custo** da peça dada como cortesia — não há lucro a dividir. Os repasses de cortesia ainda não acertados foram recalculados na atualização.

> **Vendas anteriores à versão 3.14.0** foram gravadas com a regra antiga, em que a loja absorvia o desconto sozinha. Elas ficam como estão — era o combinado na época — e o relatório avisa quando aparecem no período.

#### Entendendo a comissão do consignado

Esta é a conta que mais gera dúvida, então vale a explicação inteira.

**O fornecedor não recebe uma porcentagem do preço de venda.** Ele recebe o **custo da peça de volta** mais a **fatia combinada do lucro**.

Exemplo real: um croped que custou R$ 33,00 e foi vendido por R$ 80,00, com 65% combinados.

```
Custo da peça                       R$ 33,00
Lucro da venda (80 − 33)            R$ 47,00
Fatia do fornecedor (65% de 47)     R$ 30,55
                                    --------
Repasse ao fornecedor               R$ 63,55
Fica com a loja (35% do lucro)      R$ 16,45
```

Se fosse 65% do preço de venda, o repasse seria R$ 52,00 — e o fornecedor sairia no prejuízo, porque a peça custou R$ 33,00 e ele receberia só R$ 52,00 por algo que já era dele.

Por isso o relatório mostra a conta aberta: **custo + fatia do lucro = repasse**. Um repasse de R$ 415,50 sobre R$ 510,00 vendidos não significa 81% de comissão — significa R$ 240,00 de custo devolvido mais R$ 175,50 de lucro dividido.

#### Troca com peça consignada (3.42.0)

Uma peça consignada vendida num evento já entra no repasse daquele evento. Se a cliente
volta depois e **troca** essa peça, ela vai para a arara e pode ser vendida de novo — e o
fornecedor receberia duas vezes pela mesma peça.

Por isso, no relatório do dia da troca:

| Movimento | O que acontece com o repasse do fornecedor |
|---|---|
| A peça consignada **voltou** na troca (vendida num dia anterior) | É **abatida** — o valor que já tinha sido repassado sai do repasse do dia |
| A peça consignada **saiu** na troca | **Entra** no repasse, como numa venda |
| A peça foi vendida e trocada **no mesmo evento** | Nada a abater: ela já saiu do repasse quando voltou |

A tabela **Comissão de consignados** mostra a coluna **± Trocas** e, logo abaixo, a seção
**🔁 Consignados nas trocas** com cada peça, a data em que tinha sido vendida e o valor.
A **prestação de contas** do fornecedor (🖨️) também lista as trocas e o saldo delas.

> O repasse do dia pode ficar **negativo** quando só houve troca: é o valor a descontar
> na próxima prestação de contas daquele fornecedor.

#### Quanto vendeu de peça sua e quanto de consignado

Dois cartões no topo separam a origem do que saiu:

| Cartão | O que soma |
|---|---|
| **Vendas do Salgueiro** | O que a loja recebeu pelas peças que são dela |
| **Vendas de consignados** | O que a loja recebeu pelas peças de fornecedor |

**Os dois juntos dão o faturamento bruto** — o mesmo valor do cartão ao lado. São feitos para você transportar direto para a planilha de faturamento.

Aparecem também na aba **Vendas**, com o período De/até do topo da tela.

Embaixo de cada cartão aparece a quantidade de peças e o **valor de tabela** daquele lado — esse sim bate com a lista de produtos no fim do relatório.

> **Por que o valor do cartão é menor que o de tabela:** o desconto dado no fechamento é dividido entre as peças da venda, e a peça dada em cortesia entra valendo zero (a venda vale zero). É o mesmo critério que o sistema já usa em devolução e troca. A peça de cortesia continua contada nas **peças**, porque ela saiu do estoque.

Na lista **📦 Produtos vendidos**, cada peça de fornecedor mostra embaixo do nome de quem ela é e o percentual combinado:

> 🤝 Flor de Sal · 65% do lucro

É o suficiente para conferir o acerto sem sair da lista.

**Aviso de divergência ⚠️**

Se um produto foi marcado como consignado mas não tem fornecedor definido ou o percentual de repasse está em zero, o card de vendas de consignados exibe ⚠️. O relatório lista esses produtos com o motivo, para você corrigir o cadastro. Corrija em **Produtos → Editar** e o aviso some na próxima geração do relatório.

#### Recibo do consignado

O botão **🖨️** ao lado do nome do fornecedor na seção de comissões abre um painel com três opções:

| Opção | O que gera |
|---|---|
| **Este evento** | Recibo referente ao período exato do relatório aberto na tela (início e fim do evento) |
| **Por mês** | Selecione o mês e o ano — útil para fechar o mês sem precisar ter um evento aberto |
| **Por venda** | Lista todas as vendas do fornecedor para você escolher uma ou mais |

Na opção **Por venda**, o sistema carrega automaticamente a lista de vendas do fornecedor com data, cliente e valor. Marque as vendas que quer incluir no recibo (pode ser mais de uma) e clique em **Gerar**. Use o botão **Selecionar todas** para marcar o conjunto completo de uma vez.

Clique em **Gerar** e o sistema faz o download do PDF do recibo automaticamente.

> O recibo mostra apenas as consignações do fornecedor escolhido, com o período impresso no cabeçalho.

#### O desconto peça por peça

Ao abrir os itens de uma venda, cada linha mostra:

| Coluna | O que é |
|---|---|
| **Valor de tabela** | O preço cheio da peça |
| **Desconto** | Quanto foi abatido **daquela peça** |
| **Pagou** | Quanto entrou por ela |

O desconto dado no **total da venda** é dividido entre as peças, proporcional ao valor de cada uma. Assim a soma das linhas fecha com o valor que a cliente pagou.

Quando o abatimento veio dos dois lados, a origem aparece embaixo do valor:

> −R$ 8,00
> *R$ 5,00 no item + R$ 3,00 da venda*

> **Por que isso mudou:** antes, o desconto do fechamento não aparecia em item nenhum — as linhas mostravam "—" e a soma delas era maior que o total cobrado. E quando o operador lançava o abatimento numa peça só, parecia que aquela peça tinha levado o desconto inteiro.

Na peça dada em **cortesia**, o desconto é o valor cheio e a coluna Pagou fica zerada.

#### O fechamento da lista de produtos

A lista **📦 Produtos vendidos no evento** termina com a conta que leva ao mesmo faturamento do topo do relatório:

```
    Valor de tabela das peças        (preço cheio de tudo que saiu)
(–) Descontos lançados nos itens     (abatimento dado peça a peça)
(–) Cortesias                        (a peça saiu, a venda vale zero)
(–) Descontos no fechamento          (abatimento dado no total da venda)
=   FATURAMENTO BRUTO                ← igual ao cartão do topo
```

Por que existem duas contas:

| Número | O que é |
|---|---|
| **Valor de tabela** | O preço cheio de cada peça que **saiu da loja** |
| **Faturamento bruto** | O que a loja **recebeu** |

E o que separa um do outro:

1. **Cortesia** — a peça saiu do estoque, mas a venda vale zero. Precisa aparecer na lista (senão você não saberia que a peça saiu) e não pode entrar no faturamento (senão inflaria a receita).
2. **Desconto no fechamento** — quando o desconto é dado no total da venda, e não item a item, a linha do produto continua com o preço cheio da peça. Quem levou o abatimento foi a venda.

Os dois valores também aparecem em **cartões próprios no topo**: *Total em descontos* e *Total em cortesias*.

> Se algum dia a conta não fechar, o relatório avisa em vermelho quanto sobrou sem explicação. Isso significa que apareceu um lançamento novo mexendo no total da venda — avise o suporte.

#### 🏷️ Descontos no fechamento

Lista **todo** desconto dado no total da venda, com a origem marcada:

| Origem | O que é |
|---|---|
| **Autorizado** | O operador preencheu "autorizado por" e o motivo no fechamento |
| **Automático / tabela** | Desconto de categoria do cliente ou desconto automático à vista — vem da tabela, ninguém digitou |

Cada linha traz a venda, o cliente, quem lançou, quem autorizou, o motivo, o valor de tabela, quanto foi abatido e o percentual. No rodapé, os dois grupos aparecem somados em separado.

> Desconto dado **item a item** não aparece aqui: ele já vem abatido na linha do produto, e por isso não separa os dois totais.

---

### 👁️ Compras acompanhadas

Para que serve: a loja dá desconto a funcionários e sócios. De vez em quando alguém usa esse desconto para comprar em quantidade e revender fora. Este relatório mostra o que essas pessoas levaram, para você perceber o padrão.

**Como ligar** (uma vez só):

1. **Configurações** → **👥 Categorias de clientes**
2. Clique em **Editar** na categoria (ex.: Funcionários)
3. Marque **👁️ Acompanhar as compras desta categoria**
4. Salvar

> Vale para qualquer categoria, inclusive as que você criar depois. Categoria sem desconto também pode ser acompanhada.

**Como usar:**

1. **Relatórios** → aba **👁️ Compras acompanhadas**
2. Escolha o período em **De** e **até**
3. Se quiser, filtre por categoria e informe **a partir de N peças** para ver só quem comprou em quantidade
4. **Gerar**

**O que aparece:**

| Bloco | O que mostra |
|---|---|
| Cartões do topo | Pessoas, compras, peças levadas, valor pago e o desconto concedido |
| Lista de pessoas | Uma linha por pessoa: compras, peças, média de peças por compra, desconto e quanto pagou |
| Peças de cada pessoa | Clique no nome e abre o detalhe: **tipo de peça, quantidade e total** |
| Peças mais levadas | Ranking das peças no período, com quantas pessoas levaram cada uma |

**O sinal de alerta:** quem compra em média o **dobro de peças** do grupo aparece com o nome destacado e um ⚠️. Não é acusação — é onde vale a pena olhar. Três camisas do mesmo modelo numa compra é presente de família; dezoito é outra conversa.

Quem não tem categoria acompanhada não entra, e as vendas sem identificação (Consumidor final) também ficam de fora.

**Exportar:** botão **📊 Excel**, com uma aba por pessoa, uma com as peças de cada pessoa e outra com o total por peça.

### 📦 Estoque (conferência e inventário)

A tela **Estoque** mostra uma lista corrida, variação por variação, sem somar nada. Este relatório é o estoque **organizado e somado**:

```
VESTIDO LONGO                    Almox.  Loja   TOTAL
  Vinho / M                          4     2       6
  Vinho / G                          3     0       3
  Preto / M                          1     5       6
  Total do produto                   8     7      15

BLUSA SEDA
  Preto / P                          2     1       3
  Total do produto                   2     1       3

TOTAL GERAL                         10     8      18
```

#### Para que serve

| Situação | O que fazer |
|---|---|
| **Bater o estoque com o físico** | Marque **Coluna "Contado"**, imprima e conte peça por peça. O papel sai com espaço em branco para escrever a contagem e a diferença |
| **Conferir uma remessa que chegou** | Preencha **Cadastrados de/até** com o dia do recebimento |
| **Conferir uma remessa antiga** | Em **Agrupar por**, escolha **Data de cadastro**: cada dia vira um bloco separado, com o total daquele dia |
| **Ver onde está cada peça** | Deixe **Colunas por local** marcado |
| **Saber quanto vale o estoque** | Deixe **Valor de custo** e **Valor de venda** marcados |

#### Filtros

- **Categoria** e **Fornecedor**
- **Situação:** só com estoque · todos · só zerados
- **Cadastrados de / até** — o período em que os produtos foram cadastrados
- **Agrupar por:** Produto · Data de cadastro · Categoria

#### O que o relatório destaca

- Peça **abaixo do estoque mínimo** aparece com a linha marcada e um ▼ ao lado do total
- Se alguma peça está no total mas **sem lugar definido**, aparece um aviso em âmbar no topo. Isso acontece quando a peça entrou no sistema mas nunca foi distribuída entre os locais — resolva em **🏢 Estoques**

#### Bater o começo dos trabalhos com hoje

Marque **Mostrar movimentação**. Aparecem quatro colunas novas ao lado do que está em estoque:

| Coluna | O que é |
|---|---|
| **Entrou** | Tudo que entrou: estoque inicial do cadastro e compras recebidas |
| **Vendeu** | Peças vendidas |
| **Devolv.** | Peças que voltaram por devolução ou troca |
| **Outros** | Ajustes manuais e inventário |
| **Deveria ter** | Entrou − Vendeu + Devolvido ± Outros |

Ao lado fica **Em estoque** (o que o sistema diz que tem hoje) e **Dif.** — a diferença entre os dois. Um **✓** significa que bate.

O quadro **Fechamento**, no alto da folha, resume a conta:

```
   Entrou                 150
(−) Vendido                32
(+) Devolvido               3
(±) Ajustes                 0
=   Deveria ter           121
    Em estoque hoje       121
    Diferença               ✓ bate
```

> **Transferência entre locais não entra nessa conta** — ela só muda a peça de lugar, o total da loja não muda.

**Período das vendas:** deixe **Vendas de/até** em branco para contar desde sempre — é assim que se bate o começo dos trabalhos com hoje. Preencha só quando quiser um recorte (ex.: o que vendeu nesta semana).

> Se aparecer diferença, na maioria das vezes é estoque que já existia antes do período escolhido. Limpe as datas de venda e gere de novo.

#### Totais por grupo

Quando você agrupa por **data** ou **categoria**, cada grupo ganha a própria linha de total no fim — além do TOTAL GERAL. Assim dá para fechar remessa por remessa.

Desmarcando **Mostrar cada variação**, o relatório fica só com os totais por produto: uma folha para a visão geral, em vez do detalhamento.

> Este relatório é uma **foto de agora**. As datas do topo da tela de Relatórios não valem aqui: quem manda são os filtros da própria aba.

Botões **🖨️ Imprimir** e **📄 PDF** no topo da tela, e **📊 Excel** na própria aba. As colunas exportadas são as mesmas que você marcou.

---

## 15. Ranking

Menu **🏆 Ranking**. Mostra os produtos mais vendidos.

### Escolhendo o período

A loja não abre todo dia, então não adianta um ranking fixo de "hoje". Você escolhe:

**🎪 Por evento** (o mais usado) — o sistema **descobre sozinho** os dias em que a
loja vendeu e monta a lista para você escolher:

```
sáb 01/08 21:20 → dom 02/08 02:15 · 12 venda(s) · R$ 3.750,00
qui 30/07 19:30 → 21:00 · 5 venda(s) · R$ 890,00
sáb 25/07 20:15 → dom 26/07 03:05 · 18 venda(s) · R$ 4.120,00
```

Vendas separadas por mais de 6 horas viram eventos diferentes — por isso o sábado
que vira domingo aparece como **um evento só**.

**📅 Data e hora** — para informar um período na mão.

**Mês atual** e **Ano atual** — atalhos.

### Comparar com

Ao lado do evento há o campo **Comparar com**. O padrão é **evento anterior
(automático)**, mas você pode escolher um evento específico ou não comparar.

É daqui que sai a coluna de posição:

| Sinal | Significado |
|---|---|
| ▲3 | Subiu 3 posições em relação ao outro evento |
| ▼2 | Caiu 2 posições |
| novo | Não tinha vendido no evento comparado |
| — | Ficou na mesma posição |

### Peças ou receita

O botão **Peças vendidas / Receita** troca a ordenação. Vale olhar os dois: um
chaveiro de R$ 15 pode liderar em quantidade e sumir no ranking de dinheiro.

### O que mais aparece

- **🏷️ Categorias mais vendidas**
- **📐 Cor e tamanho que mais saem** — com o **estoque atual** ao lado. Quando está
  zerado aparece em vermelho: é a sua lista de reposição
- **👑 Melhores clientes** — quem mais gastou
- **⏰ Movimento por hora** — em que horário a loja mais vendeu

### Imprimir

Na tela aparecem os **10 primeiros**. A **impressão/PDF** e o **Excel** trazem a
**lista completa**, sem corte.

---

## 16. Catálogo de produtos

Menu **📔 Catálogo**. Gera um arquivo PDF com as peças da loja, pronto para
mandar no WhatsApp, imprimir ou levar num tablet para o cliente folhear.

### Para que serve

É a vitrine da loja em papel. Cada peça aparece com foto, nome, referência,
as cores e os tamanhos que existem, o preço e um QR code. Quem recebe o
arquivo consegue escolher a peça e dizer o número da referência — sem você
ter que mandar foto por foto.

### Passo a passo

1. Clique em **📔 Catálogo** no menu
2. Preencha o **Título** (o padrão é "Catálogo de Produtos")
3. Se for uma coleção, escreva em **Coleção / temporada** — por exemplo,
   "Coleção Verão 2027". Esse campo é opcional
4. Marque o que deve aparecer em cada peça: **preço**, **referência** e
   **QR code**. Os três vêm marcados
5. Se quiser só o que está disponível para venda, marque
   **Somente peças com estoque**
6. Na lista de **Categorias**, desmarque o que não deve entrar. Os botões
   **Todas** e **Nenhuma** ajudam quando são muitas
7. Confira o resumo — ele mostra quantas **categorias**, quantas **peças** e
   quantas **folhas** o arquivo vai ter, e muda sozinho conforme você marca
8. Clique em **📄 Gerar Catálogo PDF** e escolha onde salvar

> A geração leva alguns segundos. Catálogo com muitas fotos demora mais —
> é normal, aguarde o botão voltar ao normal.

### Como o arquivo é organizado

| Folha | O que tem |
|---|---|
| 1ª | Capa com a cor e o logo da loja, o título e a coleção |
| 2ª | Índice: cada categoria com quantas peças tem e em que folha começa |
| 3ª em diante | As peças, **sempre 4 por folha** |
| Última | Contra-capa com telefone e endereço da loja |

### O que acontece por trás

As peças saem **agrupadas por categoria, na ordem** — todas as blusas juntas,
depois as calças, e assim por diante. Mas a categoria **não começa numa folha
nova**: se as blusas terminam no meio de uma folha, as calças começam ali
mesmo, logo abaixo.

Isso é de propósito. Antes, cada categoria abria uma folha própria, então uma
categoria com uma peça só gastava uma folha inteira com um cartão e três
espaços vazios. Agora só a **última folha do catálogo** pode ficar
incompleta.

Para você não se perder, a categoria aparece em dois lugares: no alto da
folha e numa etiqueta pequena em cima do nome de cada peça.

> **As variações não repetem a peça.** Um vestido que existe em três cores e
> quatro tamanhos aparece **uma vez só**, e as cores e os tamanhos são
> listados dentro do cartão dele.

### Sobre a foto

A foto sai **quadrada**, cortada pelo centro. Fotos em pé ou deitadas são
ajustadas automaticamente — o que estiver nas pontas pode ficar de fora, então
vale conferir se a peça está centralizada na foto original.

Peça sem foto cadastrada aparece com um desenho cinza no lugar. Para trocar,
vá em **👗 Produtos**, abra a peça e clique na imagem.

### Perguntas comuns

**Posso gerar só uma categoria?** Pode. Clique em **Nenhuma** e marque só a
que você quer.

**O índice cabe sempre numa folha?** Sim. Até 18 categorias ele sai em coluna
única com letra grande; acima disso passa para duas colunas e vai apertando,
de forma que mesmo com 50 categorias continua em uma folha só.

**Para que serve o QR code?** Ele guarda o código de barras da peça. Serve
para bipar direto do papel ou da tela na hora de vender.

**Posso tirar o preço?** Pode — desmarque **Preço de venda** antes de gerar.
Útil para catálogo de atacado ou quando os preços ainda vão mudar.

---

## 17. Configurações

### Aparência

- **Nome e subtítulo da loja** — aparecem no menu e nos documentos
- **Logo do sistema** — exibida no menu lateral
- **Logo do cupom térmico** — pode ser diferente da logo do sistema
- **Ícone do aplicativo** — o ícone da barra de tarefas e do atalho. Aceita arquivo `.ico` ou uma imagem PNG quadrada (convertida automaticamente). Fica guardado na pasta de dados, então **não é perdido em atualizações**. O botão **Voltar ao padrão** restaura o original.
- **Temas prontos e cores** — cor principal, cor do menu e cor de destaque. Aplicadas na hora em todo o sistema.

### Dados da loja

Razão social, CNPJ, endereço e contato. Usados nos documentos impressos.

### Lojas

Cadastro de filiais, quando houver mais de um ponto de venda.

Ao criar ou editar uma loja, você escolhe qual **estoque ela usa** quando faz uma venda:

| Opção | Quando usar |
|---|---|
| Criar estoque próprio | Loja tem seu próprio depósito/arara separada |
| Almoxarifado Central | Loja retira direto do central, sem controle local |
| Estoque de outra loja | Duas lojas compartilham o mesmo espaço — ex.: "Loja WhatsApp" usa o estoque da loja física |

> Cada venda nessa loja vai debitar do estoque escolhido. Se a peça acabar nesse estoque, o caixa recebe um aviso mas não é bloqueado.

### Pontos

Programa de fidelidade: define quantos pontos o cliente ganha por real gasto e quanto vale cada ponto.

### PDV

- **Desconto automático à vista** — ativa ou desativa, define o percentual e o valor mínimo da compra
- **Validade do vale-troca** — quantos dias o vale vale a partir da emissão. Padrão **90 dias**; **0** emite sem vencimento. Vale vencido é recusado no pagamento. A mudança só afeta os vales emitidos daqui em diante.

### Impressoras

Escolha a impressora do **cupom térmico** (80mm) e a de **etiquetas** (60×40mm). Há um botão de teste para cada uma.

A impressão é silenciosa — não abre janela de diálogo.

### 📊 Relatórios

Controla a exibição dos **cards de resumo** nos relatórios de Vendas e Evento.

- **Exibir detalhe nos cards** — quando ligado (padrão), cada card mostra abaixo do valor principal a **quantidade de peças** e o **valor de tabela** (bruto, sem descontos aplicados). Quando desligado, os cards exibem só o valor principal, com visual mais limpo para projeção em tela.

### Rede

Ativa o acesso de outros computadores da loja. Veja a seção [Terminal em rede](#19-terminal-em-rede).

### Backup

Backup manual e restauração. Veja [Backup e segurança](#18-backup-e-segurança).

### Servidor

Para que serve: o computador do escritório vira o **servidor da loja**. Ele guarda o banco de dados e atende todos os caixas pela rede. Servidor que fecha, dorme ou não abre depois de faltar luz deixa a loja inteira parada. Esta tela evita isso. Só o administrador vê, e só no computador principal.

Como ligar:

1. Abra **Configurações → 🖥️ Servidor** no computador do escritório.
2. Ligue a chave **Modo servidor**.
3. Confira a lista **Conferência**: todos os itens com ✅.

O que acontece por trás:

| Item | O que faz |
|---|---|
| Abre junto com o Windows | O sistema abre sozinho ao ligar o computador, **minimizado**, sem ninguém precisar clicar |
| Reabre sozinho se fechar | A cada minuto o Windows confere se o sistema está aberto. Fechou ou travou? Abre de novo |
| Não entra em suspensão | Na tomada, o computador nunca suspende nem hiberna. Ao desligar a chave, volta como era antes |
| Acesso em rede | É ligado junto, porque o servidor existe para atender os caixas |

Embaixo aparecem os **caixas conectados agora**: aparelho, endereço, quem está usando e o último contato.

> **Fechar o servidor pergunta antes.** O X avisa que fechar desliga todos os caixas. O botão padrão é **Deixar aberto**, que só minimiza. Clicando em **Fechar o servidor**, o sistema não reabre sozinho por 30 minutos, tempo para uma manutenção. Depois disso, o vigia volta a abrir se estiver fechado.

> Na tela de entrada (sem ninguém logado), o X do servidor só minimiza. Para fechar de verdade, entre e feche.

### Nuvem

Backup automático em Google Drive ou OneDrive.

### Licença

Situação da licença e validade.

### Atualização

Verifica se há versão nova e instala.

### Usuários

Cadastro de usuários e permissões.

### Função / cargo

O cadastro tem o campo **Função / cargo** — almoxarifado, porteiro, financeiro, serviços gerais. Serve para funcionários, sócios e parceiros.

Ao digitar, o campo sugere as funções já usadas. Aceite a sugestão sempre que servir: senão "PORTEIRO", "Porteiro " e "porteiro" viram três coisas diferentes na hora de filtrar.

> **Função não é o mesmo que categoria.** A **categoria** é o segmento da pessoa (Funcionários, Sócio Contribuinte, Rei da Boemia) e define o desconto automático — cada cliente pertence a **uma**. A **função** é a ocupação dela dentro daquele segmento.

### Categorias de clientes

Grupos de clientes com desconto automático.

---

## 18. Usuários e permissões

Cada pessoa deve ter seu próprio usuário. Isso permite saber quem fez cada venda, devolução ou ajuste de estoque.

**Perfis:**

- **Administrador** — acesso total
- **Demais usuários** — acesso conforme as permissões marcadas

**Permissões** controlam o que a pessoa vê e faz: vender, cancelar venda, fazer devolução, ver custo dos produtos, ver dados financeiros, movimentar estoque, gerenciar clientes, alterar configurações, entre outras.

> Um vendedor sem a permissão financeira não vê faturamento, lucro nem valor de estoque no Painel — apenas a quantidade de vendas.

Para trocar a senha de alguém, entre em Configurações → Usuários, edite o usuário e defina a nova senha.

---

## 19. Backup e segurança

### O sistema nunca abre zerado

Se o arquivo do banco **sumir** ou vier **estragado** (queda de energia, computador reiniciado no meio de uma gravação), o sistema procura sozinho, entre todas as cópias, a que tem **mais vendas**, volta para ela e avisa na tela qual cópia usou e de quando ela é.

> Apareceu o aviso **⚠️ RECUPERAÇÃO AUTOMÁTICA**? Confira as últimas vendas antes de continuar. Se aparecer **🛑 BANCO DE DADOS NÃO ENCONTRADO**, não venda: restaure um backup do pendrive ou chame o suporte.

### Falta de luz e desligamento abrupto

O Windows costuma dizer "gravado" e guardar os dados na memória por alguns segundos antes de levá-los ao disco. Se a energia cair nesse intervalo, o arquivo do banco pode ficar em branco ou com um pedaço estragado. Por isso, desde a 3.38.0:

1. **Cada gravação só termina quando os dados estão no disco de verdade.** O sistema força a gravação física antes de trocar o arquivo antigo pelo novo. Se faltar luz no meio, fica o arquivo antigo inteiro ou o novo inteiro, nunca um pela metade.
2. **Ao abrir, o banco é conferido página por página.** Se houver defeito, o sistema volta sozinho para a cópia **íntegra** com mais vendas, do HD ou do pendrive. Cópia com defeito é descartada.
3. **Se nenhuma cópia íntegra tiver todas as vendas,** o sistema **não troca nada sozinho**. Ele guarda o arquivo com defeito e mostra **🛑 O ARQUIVO DO BANCO DE DADOS TEM UM DEFEITO**. Não venda e chame o suporte.

> Em **Configurações → 💾 Backup** aparece **💽 Gravação direta no disco: ativa**. Logo depois de atualizar, ela pode aparecer como "aguardando reabrir o sistema": ela passa a valer na próxima vez que o sistema for aberto.

> **Recomendação forte:** ligue o computador principal (e o roteador) num **nobreak**. Nenhum programa substitui energia estável. O nobreak dá tempo de fechar o sistema com calma.

### Segunda cópia no pendrive

Para que serve: o backup automático fica no mesmo HD do sistema. Se o HD estragar, ele vai junto. Com o pendrive, **toda gravação vai para dois lugares**: o HD e um pendrive que fica **sempre espetado** no computador.

Como ligar:

1. Espete o pendrive no computador principal e deixe-o lá.
2. Abra **Configurações → 💾 Backup**.
3. Ligue a chave **Gravar também no pendrive**. Abre uma janela: escolha a unidade dele (ex.: `E:`). Desistiu na janela? A chave volta a ficar desligada.
4. O sistema cria a pasta **SalgueiroBackup** no pendrive e grava a primeira cópia na hora. O quadro passa a mostrar **Pendrive: gravando**.

O que acontece por trás:

| No pendrive | O que é |
|---|---|
| `salgueiro-espelho.db` | O banco inteiro, atualizado a cada gravação (no máximo segundos atrás do HD) |
| `salgueiro-espelho.db.anterior` | A gravação anterior do espelho |
| `copias\` | As mesmas cópias automáticas e diárias do HD |
| `.salgueiro-espelho` | A marca que identifica esta loja. Não apague |

- **A letra do pendrive mudou** (era E:, virou F:)? O sistema o encontra sozinho pela marca.
- **Tiraram o pendrive?** As vendas continuam salvas no HD e aparece uma **faixa laranja no rodapé** até ele voltar.
- **Faltou luz e o banco do HD estragou?** Ao abrir, o sistema usa o espelho do pendrive se ele for a melhor cópia íntegra.
- Escolher uma pasta do **mesmo HD** do sistema funciona, mas o sistema avisa: se o HD estragar, as duas cópias se perdem.
- **Trocou de pendrive?** Use **🔌 Trocar o pendrive…**, ao lado da chave.
- **Ainda não tem pendrive?** Deixe a chave desligada. Nada muda no uso e não aparece aviso.

### Faixa vermelha no topo

Se o computador não conseguir gravar os dados (disco cheio, antivírus segurando o arquivo), aparece uma **faixa vermelha fixa** no alto da tela dizendo que os dados não estão sendo gravados. **Não feche o sistema** e chame o suporte — as vendas feitas nesse momento podem se perder se o sistema for fechado. A faixa some sozinha quando a gravação volta a funcionar.

### Backup automático

Além da cópia de **uma vez por dia**, o sistema guarda cópias a cada 30 minutos de uso, ao abrir e fechar o caixa, ao fechar o sistema e antes de cada atualização. Elas ficam em:

```
C:\Users\<seu usuário>\AppData\Roaming\SalgueiroGestao\dados\backups
```

### Backup manual

Configurações → **💾 Backup** → **Fazer backup agora**. Escolha onde salvar.

> **Recomendação:** faça um backup manual em pendrive ou nuvem pelo menos uma vez por semana. O backup automático fica no mesmo computador — se o HD falhar, você perde tudo.

### Backup na nuvem

Configurações → **☁️ Nuvem** — conecta com Google Drive ou OneDrive para envio automático.

### Restaurando

**Restaurar de um arquivo** (pendrive, nuvem): se o arquivo escolhido tiver **menos dados** que o sistema atual, a tela mostra os dois lados — vendas, produtos e clientes de cada um — e pede confirmação. Antes de trocar, o banco atual é guardado como "antes de restaurar".

Configurações → **💾 Backup**. A tela lista todas as cópias disponíveis, e cada linha mostra:

| Coluna | O que é |
|---|---|
| **Data e hora** | Quando a cópia foi feita |
| **Origem** | 🛡️ antes de atualizar · ✋ manual · 🗓️ automático do dia |
| **Conteúdo** | Quantas vendas, produtos e clientes existem naquela cópia |
| **Tamanho** | O tamanho do arquivo |

Clique em **↩️ Restaurar** na linha desejada. Antes de trocar qualquer coisa, o sistema mostra os números lado a lado — o que você tem hoje contra o que a cópia tem — e **avisa quando o backup tem menos dados que o atual**. Confirmando, o sistema restaura e **reinicia sozinho**.

> **Backup danificado não ganha botão de restaurar.** O sistema abre cada cópia e confere se as tabelas essenciais estão lá antes de oferecê-la.

Para restaurar um arquivo `.db` que você guardou em pendrive ou nuvem, use **↩️ Restaurar de um arquivo…**.

> A restauração **substitui todos os dados atuais**. O sistema faz uma cópia de segurança do estado atual antes de trocar.

### Proteções automáticas

- **Antes de qualquer atualização** o sistema faz um backup sozinho. Se o backup falhar, a atualização é **cancelada** — nunca começa sem ponto de retorno.
- Antes de reiniciar para aplicar a atualização, tudo que estava em aberto é gravado.
- **No boot**, se o banco vier vazio ou sem alguma tabela essencial, o sistema procura a cópia boa mais recente, restaura sozinho, guarda o arquivo com problema à parte e avisa você na tela.

---

### Quando chega mensagem

Três avisos ao mesmo tempo, porque nem toda máquina da loja tem som:

- Uma **etiqueta amarela** ao lado do balão, com quantas mensagens não lidas você tem. Ela **fica na tela até você ler**
- Um **aviso rápido** mostrando quem mandou e o começo do texto — clique nele para abrir a conversa. Some sozinho em alguns segundos
- O número no **balão** e um bip, se o computador tiver caixa de som

> Dispensar o aviso rápido no ✕ **não** apaga a etiqueta. Ela só sai quando você abre e lê.

---

## 20. Terminal em rede

Permite que outro computador, **celular ou tablet** da loja acesse o sistema pelo navegador, usando o mesmo banco de dados.

### Ligando

1. No computador principal: **Configurações → 🌐 Rede** → ativar
2. O sistema mostra o endereço, algo como `http://192.168.0.10:8750`
3. No outro aparelho, abra o navegador e digite esse endereço
4. Faça login normalmente, com o usuário de cada pessoa

> O computador principal precisa ficar **ligado e com o sistema aberto** — é ele que guarda os dados.
> Todos precisam estar na **mesma rede** (mesmo Wi‑Fi ou cabo).

### No celular e no tablet

O sistema se adapta à tela do aparelho:

- O menu vira uma **gaveta**: toque no **☰** no canto superior esquerdo para abrir, escolha a tela e ele fecha sozinho
- Botões e campos ficam **maiores**, próprios para o dedo
- No PDV, o carrinho fica em cima e os totais embaixo
- O botão **Finalizar venda** fica fixo na base da tela
- Tabelas largas (estoque, relatórios) **rolam para o lado** em vez de espremer tudo

> **Dica:** no navegador do celular, use "Adicionar à tela de início". O sistema abre como se fosse um aplicativo, sem a barra de endereço.

**O que muda no aparelho pela rede:** a impressão sai pela janela de impressão do próprio aparelho, não pela impressora térmica do balcão. Cupom e vale saem silenciosamente **só no computador principal**; no aparelho pela rede a janela de impressão abre sozinha ao finalizar a venda.

### Salgueiro Terminal — o programa dos caixas

Para que serve: nos computadores de caixa, o navegador dá lugar a um **programa próprio**, o **Salgueiro Terminal**. Ele acha sozinho o computador do escritório, mostra o sistema e **imprime cupom, etiqueta e relatório na impressora do próprio caixa, sem abrir janela**.

Como instalar em cada caixa:

1. Copie o instalador **Salgueiro Terminal Setup** para o computador do caixa e abra-o.
2. O programa abre sozinho e procura o servidor na rede. Leva alguns segundos.
3. Achou: aparece a tela de entrada do sistema. Entre com o usuário de quem vai usar o caixa.
4. Clique no **⚙** no canto inferior esquerdo e escolha as impressoras deste caixa: **Cupom**, **Etiquetas** e **Folhas A4**. Use **Testar** em cada uma.

O que acontece por trás:

| Situação | O que o programa faz |
|---|---|
| Servidor encontrado | Guarda o endereço e, nas próximas vezes, conecta direto |
| Servidor não encontrado | Mostra o aviso e deixa digitar o endereço (aparece em **Configurações → 🖥️ Servidor** no escritório) |
| O escritório saiu do ar | Avisa por cima da tela e tenta de novo sozinho. **A venda montada continua ali** |
| O endereço do servidor mudou | Depois de 1 minuto sem resposta, procura de novo sozinho |
| Impressora não escolhida | Abre a janela de impressão do Windows, como no navegador |
| Versão nova no escritório | Ao abrir, o caixa se atualiza sozinho **pela rede da loja**, sem internet |

> O computador do escritório precisa estar com o **modo servidor** ligado (Configurações → 🖥️ Servidor) e no **cabo** ou no Wi-Fi da loja. Caixa no Wi-Fi de visitantes nunca encontra o servidor.

> Fechar o programa pergunta antes: uma venda montada e não finalizada naquele caixa seria perdida. As vendas finalizadas ficam guardadas no escritório.


## 21. Atualizações

O sistema verifica atualizações sozinho pouco depois de abrir. Havendo versão nova, aparece um aviso no menu lateral e uma mensagem na tela.

Para atualizar: Configurações → **🔄 Atualização** → **Baixar e instalar**. O sistema reinicia sozinho ao terminar.

Seus dados, configurações e o ícone personalizado **não são afetados** pela atualização.

### O que mudou em cada versão

Na mesma tela, do lado direito, fica o quadro **📢 O que mudou**: a lista de todas as
versões e o que cada uma trouxe, escrita em linguagem simples.

- A versão que você está usando aparece com o selo verde **INSTALADA**
- Se houver uma versão mais nova que a sua, ela aparece com o selo âmbar **DISPONÍVEL**
- Clique em qualquer versão para abrir a lista de mudanças

Use isso depois de atualizar, para saber o que apareceu de novo no sistema.

---

## 22. Solução de problemas

| Problema | O que fazer |
|---|---|
| **"Nenhum caixa aberto"** | PDV → Abrir caixa |
| **Cupom não imprime** | Configurações → Impressoras → confira a impressora e use o botão de teste |
| **Etiqueta sai cortada** | Confirme que o papel é 60×40mm e que a impressora certa está selecionada |
| **Painel com número estranho** | Clique em 📊 Painel no menu para recarregar |
| **Terminal não conecta** | Veja a seção [Terminal em rede](#19-terminal-em-rede) |
| **Esqueci a senha** | Peça a um administrador para redefinir |
| **"Muitas tentativas erradas. Aguarde…"** | Cinco senhas erradas seguidas bloqueiam aquele usuário por 5 minutos (o tempo dobra se continuar errando). Espere e digite com calma |
| **Faixa vermelha "dados não estão sendo gravados"** | Não feche o sistema; chame o suporte (veja Backup e segurança) |
| **Faixa laranja "Pendrive de segurança não encontrado"** | Espete o pendrive de novo. As vendas continuam salvas no HD |
| **O sistema abriu sozinho / reabriu depois que fechei** | É o modo servidor. Para fechar por um tempo, use **Fechar o servidor** (30 minutos sem reabrir). Para acabar com isso: Configurações → 🖥️ Servidor → desligue a chave |
| **Caixa mostra "Servidor não encontrado"** | Confira se o computador do escritório está ligado com o sistema aberto e o modo servidor ligado. Digite o endereço que aparece em Configurações → 🖥️ Servidor |
| **Caixa diz "a impressora … não respondeu"** | Confira se a impressora está ligada. No ⚙ do caixa, escolha a impressora de novo e use **Testar** |
| **Servidor com item ⚠️ na conferência** | Desligue e ligue de novo a chave **Modo servidor**. Se continuar, chame o suporte |
| **Aviso "O arquivo do banco de dados tem um defeito"** | Não venda. O arquivo foi guardado; chame o suporte |
| **"Gravação direta no disco: aguardando reabrir o sistema"** | Normal logo depois de atualizar. Feche e abra o sistema |
| **"Esta venda já teve devolução… não pode ser cancelada"** | Use Devolver nas peças que restam |
| **Desconto na peça pedindo senha do administrador** | É de propósito: desconto manual, no total ou na peça, sempre passa pelo administrador |
| **Produto não aparece na busca** | Verifique se está ativo e se tem o código de barras correto |
| **Estoque diferente da contagem** | Estoque → Kardex para ver o histórico; corrija com um Ajuste |
| **"Acabou na loja, pegue no almoxarifado"** | A peça saiu da arara sem a descida ter sido registrada. Faça a transferência em 🏢 Estoques (locais) |
| **A loja aparece com 0 peças** | Normal logo após a atualização: tudo começa no Almoxarifado Central. Faça o balanço e desça por romaneio |
| **Ranking vazio** | Você está vendo um período sem venda. Troque para **Por evento** e escolha um evento da lista |
| **Não consigo fechar a cortesia** | Os campos "Autorizado por" e "Para quem foi" são obrigatórios |
| **Pede senha de administrador no desconto** | Corrigido na 3.3.0. Agora é a sua própria senha, mais quem autorizou e o motivo |
| **Não sei quem deu um desconto** | Relatórios → Evento → seção 🏷️ Descontos autorizados |
| **A foto da variação some ao salvar** | Corrigido na 3.3.0. Atualize o aplicativo |
| **Categoria de cliente perdeu o desconto** | Bug corrigido na 3.3.0. Reponha o percentual em Clientes → Categorias |
| **Preciso conferir o estoque na mão** | Relatórios → 📦 Estoque → marque "Coluna Contado" → Imprimir |
| **Chegou mercadoria e quero conferir** | Relatórios → 📦 Estoque → preencha "Cadastrados de/até" |
| **Não conferi no dia do recebimento** | Relatórios → 📦 Estoque → Agrupar por **Data de cadastro** |
| **Quero bater o estoque desde o começo** | Relatórios → 📦 Estoque → marque "Mostrar movimentação" e deixe as datas de venda em branco |
| **O relatório acusa diferença** | Costuma ser estoque anterior ao período. Limpe "Vendas de/até" e gere de novo |
| **Não achei o botão de preço de custo** | Barra de cima do PDV: **🏷️ Preço de custo** — ou tecla **F8** |
| **"Sem preço de custo cadastrado"** | A peça não tem custo no cadastro. Vá em 👗 Produtos e preencha o preço de custo |
| **Não consigo dar desconto na venda a custo** | É proposital: o custo já é o piso. Desligue o modo se precisar de desconto |
| **Quem vendeu a preço de custo?** | Relatórios → Evento → seção 🏷️ Vendas a preço de custo |
| **Consignado a custo: o fornecedor perde?** | Não. Ele recebe o custo da peça de volta; quem abre mão da margem é a loja |
| **Aviso de peça sem lugar definido** | A peça existe no total mas não foi distribuída. Vá em 🏢 Estoques e faça a distribuição |
| **Peça sem foto no catálogo** | Aparece um desenho cinza no lugar. Vá em 👗 Produtos, abra a peça e clique na imagem |
| **A foto do catálogo cortou a peça** | A foto sai quadrada, cortada pelo centro. Refaça a foto com a peça centralizada |
| **O botão de gerar catálogo está apagado** | Nenhuma categoria está marcada. Clique em **Todas** ou marque ao menos uma |
| **Não quero preço no catálogo** | Desmarque **Preço de venda** antes de gerar |
| **O catálogo demora para sair** | Normal com muitas fotos. Espere o botão voltar ao normal — o resumo mostra quantas folhas serão |
| **Preciso cadastrar peça igual a outra** | Botão **Duplicar** na linha do produto |
| **A cliente perdeu o vale-troca** | 🎫 Vales-Troca → botão **🖨️ 2ª via** na linha (sai com o saldo atual) |
| **O vale não imprimiu** | Clique em **🖨️ Imprimir o vale** no próprio aviso. Sem impressora configurada, abre a janela de impressão |
| **Cadastrei peça e o estoque ficou zerado** | Corrigido na 3.5.2. Atualize e confira em Relatórios → 📦 Estoque, filtro "Cadastrados de/até" |
| **Escrevi no chat e ninguém viu** | Corrigido na 3.6.0 — o canal geral não avisava a equipe |
| **Não consigo excluir o Consumidor final** | É cliente do sistema: recebe as vendas sem identificação |
| **Não consigo digitar a quantidade** | Corrigido na versão 3.2.0. Clique no campo Qtd (o valor já vem selecionado), digite por cima e aperte Enter |
| **A troca não conclui** | Corrigido na versão 3.2.0 — o sistema travava ao confirmar. Atualize o aplicativo |
| **Não acho o botão de troca** | Está na barra de cima do PDV: **🔄 Troca** (ou tecla **F6**) |
| **"Nenhum caixa aberto" ao trocar** | A troca gera uma venda, então precisa de caixa aberto. Abra o caixa e refaça |
| **Não acho a venda para trocar** | A busca começa no dia de hoje. Mude as datas **De** e **Até** se a compra foi outro dia |
| **A venda não tem botão 🔄 Trocar** | A venda foi cancelada ou já teve todas as peças devolvidas |
| **"Este vale-troca venceu em..."** | O vale passou do prazo. O prazo padrão fica em Configurações → PDV |
| **Sumiu o botão de entrada no estoque** | A partir da 3.8.0 só o administrador altera quantidade. Entre com o login de administrador |
| **"Apenas o administrador pode fazer isto"** | A ação mexe no número do estoque ou mostra quem está conectado. Peça ao administrador |
| **Preciso editar só as peças consignadas** | Produtos → filtro ao lado das categorias → **🤝 Somente consignados** |
| **A comissão do consignado parece alta demais** | Não é porcentagem do preço: o fornecedor recebe o custo da peça de volta **mais** a fatia do lucro. O relatório mostra a conta aberta |
| **"Produtos vendidos" soma mais que o faturamento** | A partir da 3.9.0 a lista fecha no mesmo valor do topo, abatendo cortesias e descontos linha a linha |
| **Quero saber quanto dei de desconto no evento** | Cartão **Total em descontos** no topo, e a seção 🏷️ Descontos no fechamento com cada venda |
| **O relatório avisou que sobrou valor sem explicação** | Apareceu um lançamento novo mexendo no total da venda. Avise o suporte com o print |
| **Não consigo fechar a venda com desconto** | Desde a 3.10.0 é preciso senha de administrador. Chame quem pode liberar |
| **A autorização do desconto venceu** | Ela vale 5 minutos e serve para uma venda. Peça de novo |
| **Quero acompanhar o que os funcionários compram** | Configurações → Categorias de clientes → marque **👁️ Acompanhar** na categoria. Depois, Relatórios → 👁️ Compras acompanhadas |
| **O relatório de acompanhamento está vazio** | Nenhuma categoria foi marcada ainda, ou ninguém dessa categoria comprou no período |
| **Quanto vendi de peça minha e de consignado?** | Cartões **Vendas do Salgueiro** e **Vendas de consignados**, no topo das abas Vendas e Evento |
| **O card de consignados mostra ⚠️** | Há produtos marcados como consignados sem fornecedor ou sem percentual definido. O relatório lista quais são — corrija em Produtos → Editar |
| **Quero o recibo de um fornecedor por mês, não por evento** | Relatório de evento → seção Comissão de consignados → botão 🖨️ ao lado do fornecedor → **Por mês** |
| **O recibo "Este evento" mostrava vendas de outros dias** | Corrigido na 3.24.0. Atualize o aplicativo |
| **A fatia do lucro do consignado aparecia com centavos a mais** | Corrigido na 3.24.0. Era um erro de arredondamento acumulado por item. Atualize o aplicativo |
| **Quero esconder a qtd de peças e o valor de tabela dos cards** | Configurações → **📊 Relatórios** → desative **Exibir detalhe nos cards** |
| **Não sei o percentual do fornecedor daquela peça** | Ele aparece embaixo do nome na lista de produtos vendidos, e na coluna própria do Excel |
| **A operadora mudou a taxa do cartão** | Configurações → PDV → **Taxas da maquininha**. Vale para os relatórios gerados dali em diante |
| **Zerei uma taxa sem querer** | Deixe o campo em branco e salve: o sistema volta ao valor padrão. Ou use **Restaurar padrão** |
| **O programa abre pequeno ou some na barra de tarefas** | Corrigido na 3.25.19. Ele volta a abrir sempre em tela cheia. Atualize o aplicativo |
| **Total em cortesias mostrava o preço de venda** | Desde a 3.42.0 mostra o custo das peças — o que a cortesia custou de verdade |
| **O fornecedor recebia pela cortesia como se fosse venda** | Desde a 3.42.0 a cortesia de consignado repassa só o custo. Veja a seção 🎁 Cortesias de consignado |
| **Peça consignada trocada era repassada duas vezes** | Desde a 3.42.0 a peça que volta na troca é abatida no relatório do dia da troca. Veja 🔁 Consignados nas trocas |
| **O recibo do consignado não batia com o relatório de comissão** | Corrigido na 3.25.20. Agora os dois mostram os mesmos valores — o repasse é calculado sobre o valor recebido |
| **No estoque, digitei 20 e virou 120** | Corrigido na 3.25.20. Os campos de entrada, saída e ajuste não vêm mais com número pré-preenchido |
| **O estoque abria vazio, tinha que buscar** | Desde a 3.25.21 a tela de Estoque já abre com todos os produtos em ordem alfabética. Os botões de Entrada, Saída e Ajustar aparecem em cada linha — só para o administrador |
| **Dava erro "Aborted(OOM)" ao ajustar o estoque** | Corrigido na 3.25.22. As fotos saíram de dentro do banco (o que causava o erro) e passaram a ser arquivos guardados em local seguro. A conversão é automática na primeira abertura, com backup antes |
| **Quero ver a foto da peça no estoque** | Desde a 3.25.22 a tela de Estoque mostra a miniatura da foto ao lado de cada peça |
| **Transferi tudo mas a origem ficou negativa** | Corrigido na 3.25.25. Agora "Levar tudo da origem" esvazia o local por completo — a origem fica zerada, mesmo que alguma peça estivesse com saldo negativo. Na opção "Selecionar da lista" também dá para digitar a quantidade de cada produto. |
| **Transferir muitas peças de uma vez entre locais** | Na transferência (Estoques → Transferir), use **📦 Levar tudo da origem** para colocar todo o saldo do local no romaneio, ou **☑️ Selecionar da lista** para marcar vários produtos com caixinhas e adicionar todos juntos. Desde a 3.25.23 |
| **Cliquei no botão do meio da barra de título e a tela sumiu** | Corrigido na 3.25.19: esse botão foi desabilitado. Use só o **_** para minimizar e o **X** para fechar |
| **Aparecem janelas pretas ao abrir o programa** | Corrigido na 3.25.19. Atualize o aplicativo |
| **O balão do chat tapa o fim do relatório** | Arraste o balão para outro canto — ele fica onde você largar. Dois cliques devolvem ao lugar de origem |
| **O balão apareceu no relatório impresso** | Corrigido na 3.13.0. Atualize o aplicativo |
| **Não vejo o desconto nos itens da venda** | Corrigido na 3.14.0: cada peça mostra quanto foi descontado dela e quanto foi pago |
| **Por que o líquido é igual ao bruto?** | Não houve devolução no período. A linha de devoluções aparece com R$ 0,00 |
| **Onde coloco o cargo da pessoa?** | Campo **Função / cargo** no cadastro do cliente. Também entra na importação |
| **O mesmo CPF virou dois clientes** | Acontecia quando um vinha de importação e outro do cadastro à mão. Corrigido na 3.15.0 |
| **Sistema não abre** | Reinicie o computador. Persistindo, entre em contato com o suporte |

### Diferença entre cancelar e devolver

Esta confusão é comum e afeta os relatórios:

- **Cancelar** — a venda não deveria ter acontecido (lançamento errado). Ela some do Painel e dos relatórios.
- **Devolver** — a venda aconteceu, mas o cliente trouxe a peça de volta. A venda continua no histórico e o valor devolvido aparece separado.

---

**Suporte técnico**
ML Lopes Design — mlopesdesign@gmail.com

*Manual referente à versão 3.15.0*
