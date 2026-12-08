# Guia Rápido — Salgueiro Gestão

**As principais funções do dia a dia, em uma folha.**

---

## Começando o dia

1. Abra o **Salgueiro Gestão** pelo ícone da área de trabalho
2. Digite seu **usuário** e **senha**
3. Vá em **🛒 PDV — Vendas** e clique em **Abrir caixa**
4. Informe quanto tem de dinheiro na gaveta (troco inicial) e confirme

> Sem caixa aberto não é possível vender.

---

## Fazer uma venda

| Passo | O que fazer |
|---|---|
| 1 | Bipe o código de barras da peça (ou digite o nome) |
| 2 | Repita para cada peça |
| 3 | Se o cliente é cadastrado, aperte **F4** e busque pelo nome |
| 4 | Aperte **F10** para finalizar |
| 5 | Escolha a forma de pagamento e confirme |
| 6 | O cupom sai **sozinho** na impressora. Para outra via: **Imprimir de novo** |

**Teclas de atalho no PDV:**

- **F2** — ir para o campo de busca
- **F3** — consultar preço (sem lançar na venda)
- **F4** — identificar o cliente
- **F6** — fazer uma troca
- **F10** — finalizar a venda

**Mudar a quantidade de uma peça:** clique no campo **Qtd**, digite o número por cima
e aperte **Enter**. Também funciona pelas setinhas ▲▼ ou bipando a peça de novo.

**Formas de pagamento:** Dinheiro · PIX · Cartão Débito · Cartão Crédito · Crediário · Vale-troca · **Cortesia (brinde)**

> Pagamentos em dinheiro ou PIX podem ter desconto automático à vista, se estiver configurado.

---

## Dar uma peça de cortesia (brinde)

1. Faça a venda normalmente e aperte **F10**
2. Em forma de pagamento, escolha **Cortesia (brinde)**
3. Preencha os dois campos **obrigatórios**:
   - **Autorizado por** — quem liberou
   - **Para quem foi** — quem recebeu
4. Confirme

> A venda entra com **valor zero** (não conta como faturamento, não mexe no caixa),
> mas a **peça sai do estoque** normalmente. No relatório, a cortesia aparece pelo **custo**.
> Peça **consignada** dada como cortesia: o fornecedor recebe **só o custo**.
> Sem preencher os dois campos o sistema não deixa fechar a venda.

---

## Devolução (cliente traz a peça de volta e quer o dinheiro)

1. No PDV, clique em **Vendas** (ou **Histórico**)
2. Localize a venda e clique em **↩ Devolver**
3. Marque quantas peças voltaram
4. Escolha o reembolso: **Dinheiro**, **Estorno/cartão** ou **Vale-troca**
5. Confirme

> Se escolher **Vale-troca**, o sistema gera o código e **imprime o vale** na impressora de cupom. Entregue o papel à cliente.

---

## Troca (cliente leva outra peça no lugar)

Qualquer vendedor pode fazer. Precisa de **caixa aberto**.

1. No PDV, clique em **🔄 Troca** (ou aperte **F6**)
2. Ache a venda: já abre nas vendas de **hoje** — bipe o cupom, digite o número
   da venda ou o nome da cliente. Compra de outro dia? Mude as datas **De/Até**.
3. Clique em **🔄 Trocar** na linha da venda
4. **Lado esquerdo** — marque as peças que voltaram (o crédito aparece sozinho)
5. **Lado direito** — busque e adicione as peças que a cliente vai levar
6. Resolva a diferença e confirme

| Diferença | O que fazer |
|---|---|
| Peça nova **mais cara** | Cliente paga a diferença — escolha Dinheiro, PIX, Débito ou Crédito |
| **Mesmo valor** | Nada a acertar. É só confirmar |
| Peça nova **mais barata** | Escolha o destino da sobra (tabela abaixo) |

**Teve desconto na compra? O desconto acompanha a troca.**
Peça de R$ 100 comprada com 10% (pagou R$ 90):

| Troca por | Peça nova sai por | Resultado |
|---|---|---|
| Outra de R$ 100 | R$ 90 | nada a acertar |
| Uma de R$ 200 | R$ 180 | paga R$ 90 |
| Uma de R$ 50 | R$ 45 | sobram R$ 45 |

> A loja fica com a mesma margem da venda original em todos os casos.

**Sobrou dinheiro a favor da cliente — 4 opções:**

| Opção | O que acontece |
|---|---|
| 🎫 Vale-troca | Gera um código com validade para usar depois |
| 💵 Dinheiro | Sai da gaveta agora (entra como sangria no fechamento) |
| 💳 Estorno no cartão | Só o registro — **o estorno você faz na maquininha** |
| — Nada | A cliente abre mão da diferença |

> A peça que voltou entra no estoque e a que saiu é baixada, tudo de uma vez.

---

## Dar desconto na venda

**Desde a 3.10.0, desconto na mão só sai com senha de administrador.**

1. Digite o desconto no campo **Desconto geral** (ou por item)
2. Aperte **F10**
3. O sistema pede a autorização:
   - **Você é administrador?** digite só a sua senha
   - **Não é?** chame quem pode liberar — ele digita o login e a senha dele
4. Informe o **motivo** e confirme

> A autorização vale 5 minutos e serve para uma venda só.

**Continuam livres, sem pedir nada:** desconto de categoria do cliente e
desconto automático à vista.

Tudo fica registrado e aparece em Relatórios → Evento → **🏷️ Descontos no fechamento**.

---

## Cadastrar peça parecida com outra

**Produto inteiro:** em **👗 Produtos**, clique em **Duplicar** na linha da peça.
O cadastro abre preenchido — ajuste nome e preço e salve.

**Só mais um tamanho:** dentro do cadastro, na grade de cor e tamanho, clique no botão de
**duplicar** da linha. Ela é copiada com a cor e a foto, e o cursor vai para o Tamanho.

> Nos dois casos o estoque começa zerado e o código de barras é novo.

---

## Usar um vale-troca

1. Faça a venda normalmente
2. Aperte **F10** para finalizar
3. Em forma de pagamento, escolha **Vale-troca**
4. Digite o código **VT-XXXXXX**
5. O sistema mostra o saldo e abate do total

**O vale sai impresso.** Assim que é gerado, o sistema imprime na impressora de
cupom, com código, valor e validade. É só entregar o papel à cliente.

**Perdeu o papel?** Menu **🎫 Vales-Troca** → **🖨️ 2ª via** na linha do vale.
A segunda via sai com o **saldo atual**, não com o valor original.

> Para consultar vales em aberto: menu **🎫 Vales-Troca** — mostra saldo e **até quando vale**.

> Todo vale tem **prazo** (padrão 90 dias). Vencido, o sistema recusa e avisa a data.
> O prazo se ajusta em Configurações → PDV.

---

## Cadastrar um produto

1. Menu **👗 Produtos** → **+ Novo produto**
2. Preencha **Nome** e **Preço de venda** (obrigatórios)
3. Na **Grade**, informe cor, tamanho e quantidade de cada variação
4. Use **+ Variação** para adicionar mais linhas
5. Salvar

> Os campos de quantidade começam vazios. Deixar em branco = zero.
> O código de barras é gerado automaticamente se você não digitar um.

**Peça sem cor nem tamanho?** Deixe os dois em branco e preencha só a
quantidade — vira **Única / U** com o estoque que você digitou.

---

## Editar só as peças consignadas

1. Menu **👗 Produtos**
2. No filtro ao lado das categorias, escolha **🤝 Somente consignados**
3. A lista passa a mostrar só as peças de fornecedor — edite uma a uma

> Embaixo do nome aparece de quem é a peça e a fatia combinada.
> Para voltar, escolha **Consignados e próprios**.

---

## Mexer no estoque (só administrador)

A partir da versão 3.8.0, **alterar quantidade em estoque é só do administrador**:
entrada, saída manual, ajuste de inventário, transferência entre locais e criação
de estoque.

Quem não é administrador continua **consultando** normalmente: bipa o código, vê
o saldo, imprime o balanço.

> **Vender não mudou.** O PDV baixa o estoque sozinho, e devolução, troca e
> recebimento de compra continuam funcionando para todo mundo.

---

## Imprimir etiquetas

**Um produto:** em **Produtos**, clique no botão **🏷️** da linha do produto e escolha a quantidade por variação.

**Vários produtos:** marque as caixinhas dos produtos e clique em **🏷️ Imprimir etiquetas**.

---

## Lista de produtos para conferência

1. Menu **👗 Produtos** → **📋 Exportar lista**
2. Escolha a categoria, o filtro de estoque e quais colunas quer
3. Marque **Coluna "Conferido"** se for contar peça por peça
4. Escolha **PDF** (imprimir) ou **Excel**
5. **Gerar lista**

---

## Relatório de uma ou várias lojas (soma)

1. Menu **📈 Relatórios** → aba **🏬 Por loja**
2. Marque as lojas que quer ver (uma ou mais)
3. Informe abertura e fechamento (data e hora) → **Gerar relatório**

Com mais de uma loja marcada, tudo é a **soma** delas, e o quadro **Soma das lojas selecionadas** mostra quanto cada uma vendeu.

## Gerar o catálogo da loja em PDF

1. Menu **📔 Catálogo**
2. Preencha o **Título** e, se quiser, a **Coleção / temporada**
3. Marque o que aparece em cada peça: **preço**, **referência**, **QR code**
4. Desmarque as categorias que não entram (**Todas** / **Nenhuma** ajudam)
5. Confira o resumo: **categorias · peças · folhas**
6. **📄 Gerar Catálogo PDF** e escolha onde salvar

> São sempre **4 peças por folha**, agrupadas por categoria. Capa, índice e
> contra-capa entram sozinhas. Com muitas fotos demora alguns segundos.

**Só uma categoria:** clique em **Nenhuma** e marque a que você quer.
**Sem mostrar preço:** desmarque **Preço de venda** antes de gerar.

---

## Vender a preço de custo

1. Ponha as peças no carrinho
2. **🏷️ Preço de custo** na barra de cima (ou **F8**)
3. Um administrador digita a senha e o **motivo**
4. Confira: a tabela sai riscada e o custo aparece embaixo
5. Finalize normalmente

> Nesta venda **não há desconto nenhum** — nem o do dinheiro. O custo é o piso.
> Para desligar, clique no botão de novo.

**Peça sem custo cadastrado não entra** — o sistema diz quais são.
**Conferir depois:** Relatórios → Evento → 🏷️ Vendas a preço de custo.

---

## Conferir o estoque (inventário ou recebimento)

1. Menu **📈 Relatórios** → aba **📦 Estoque**
2. Escolha os filtros e clique em **Gerar relatório**
3. Marque **Coluna "Contado"** para sair espaço em branco
4. **🖨️ Imprimir** e contar peça por peça

O relatório sai assim: o produto, embaixo cada cor e tamanho, o **total do
produto**, e no fim o **TOTAL GERAL**. Uma coluna para cada lugar
(Almoxarifado, Loja).

**Chegou mercadoria?** Preencha **Cadastrados de/até** com o dia do
recebimento. Se já passou e você não conferiu no dia, escolha
**Agrupar por → Data de cadastro**: cada dia vira um bloco com o total dele.

**Bater o começo dos trabalhos com hoje:** marque **Mostrar movimentação** e
deixe as datas de venda em branco. Saem as colunas:

```
Entrou  −  Vendeu  +  Devolvido  =  Deveria ter   |   Em estoque hoje   |   Dif.
```

O quadro **Fechamento** no alto fecha a conta. **✓ bate** = tudo certo.

> Peça abaixo do mínimo sai destacada. Exporta em **Excel** também.
> Agrupando por data ou categoria, cada grupo ganha o total dele no fim.

---

## Usar no celular ou tablet

1. No computador principal: **Configurações → 🌐 Rede** → ativar
2. Anote o endereço que aparece (ex.: `http://192.168.0.10:8750`)
3. No celular, abra o navegador e digite esse endereço
4. Faça login com o seu usuário

No celular o menu fica na gaveta — toque no **☰** no canto para abrir.

> O computador principal precisa estar ligado e com o sistema aberto.
> Dica: use "Adicionar à tela de início" e ele abre como um aplicativo.

---

## Tirar o balão do chat da frente

Segure o botão do mouse em cima do balão 💬 e **arraste** para onde quiser.
Ele fica ali, mesmo depois de fechar o sistema.

**Dois cliques** no balão devolvem ele ao canto de baixo à direita.

> A posição é de cada computador. E o balão **não sai mais na impressão**.

---

## Chegou mensagem no chat

Você vê de três formas, mesmo sem som:

- **Etiqueta amarela** ao lado do balão 💬 com o número de não lidas — fica até você ler
- **Aviso rápido** com quem mandou e o começo do texto — clique para abrir
- Número no balão e bip, se a máquina tiver som

---

## Acompanhar o que os funcionários compram

**Ligar (uma vez):** Configurações → **👥 Categorias de clientes** → Editar a
categoria (ex.: Funcionários) → marcar **👁️ Acompanhar as compras desta categoria**.

**Ver:** Relatórios → aba **👁️ Compras acompanhadas** → escolha o período → **Gerar**.

| Para | Faça |
|---|---|
| Ver só quem comprou muito | Preencha **a partir de N peças** (ex.: 10) |
| Ver o que a pessoa levou | Clique no nome — abre tipo de peça, quantidade e total |
| Ver a peça mais levada | Tabela **Peças mais levadas no período**, no fim |

> Quem compra o dobro da média do grupo aparece destacado com ⚠️.

---

## Fechando o dia

1. No PDV, clique em **Fechar caixa**
2. Confira os valores por forma de pagamento
3. Informe quanto tem de dinheiro na gaveta
4. O sistema mostra se sobrou ou faltou
5. Confirme

---

## Descer peças do almoxarifado para a loja

1. Menu **🏢 Estoques (locais)** → **📥 Transferir peças**
2. **De:** Almoxarifado Central · **Para:** a loja
3. No campo **Escolha o produto**, digite o nome ou bipe o código
4. Clique no produto — **todas as cores e tamanhos aparecem** com o que há na origem
5. Digite a quantidade de cada um (ou use **Levar tudo**)
6. Busque outro produto se quiser juntar no mesmo romaneio
7. Escreva a observação e clique em **Transferir e gerar romaneio**

> Só vai o que você digitou. Linha em branco fica de fora.
> Pediu mais do que tem? O sistema avisa e volta para o máximo.

Um aviso clicável aparece na tela — clique para abrir o romaneio:
- **🖨️ Imprimir** — em papel
- **📄 Baixar PDF** — para mandar por **WhatsApp ou e-mail**

> Transferir **não cria nem some peça** — só muda de lugar. O total continua o mesmo.

---

## Fechar um evento (feijoada, sábado de samba)

1. Menu **📈 Relatórios** → aba **🎪 Evento / Pós-venda**
2. Informe **Início** e **Fim** com **data e hora** (o botão **Sáb 20h → Dom 4h**
   já preenche)
3. Diga se o **Pix** entrou na chave (sem taxa) ou na maquininha (0,49%)
4. Marque o que quer no relatório
5. **Gerar relatório**

Você recebe o fechamento pronto:

```
   Faturamento bruto
(–) Devoluções
(–) Taxas da maquininha
(–) Comissão de consignados
=   LÍQUIDO A RECEBER
```

Mais a lista de vendas, os produtos vendidos com quantidade e as cortesias.
Exporte em **PDF** ou **Excel**.

---

## Quais cores e tamanhos mais venderam

Menu **📈 Relatórios** → aba **Mais vendidos** (ou a seção 🏆 Mais vendidos do Relatório de Evento).
Embaixo de cada produto aparecem as cores e tamanhos que saíram, com a quantidade de cada
(ex.: *Branca · M 27*). Bom para saber o que repor.

## Ver os mais vendidos de um evento

1. Menu **🏆 Ranking**
2. Deixe em **🎪 Por evento** e escolha o evento na lista
   (o sistema monta a lista sozinho, com data, horário e faturamento)
3. Em **Comparar com**, deixe **Evento anterior** para ver quem subiu e quem caiu

> ▲3 = subiu 3 posições · ▼2 = caiu 2 · "novo" = não vendeu no evento anterior

Troque entre **Peças vendidas** e **Receita** — as duas contas mostram coisas
diferentes. Na tela ficam os 10 primeiros; a impressão e o Excel trazem a lista toda.

---

## Quanto vendi de peça minha e de consignado

Menu **📈 Relatórios** → aba **Vendas** (ou **🎪 Evento**). No topo:

- **Vendas do Salgueiro** — o que entrou pelas peças da loja
- **Vendas de consignados** — o que entrou pelas peças de fornecedor

> Os dois somados dão o **faturamento bruto**. Embaixo de cada um aparece o
> valor de tabela, que bate com a lista de produtos.

Na lista de produtos vendidos, a peça de fornecedor mostra de quem é e o
percentual combinado, embaixo do nome.

> Se o card mostrar ⚠️, há produtos consignados sem fornecedor ou percentual
> definido. O relatório lista quais são — corrija em Produtos → Editar.

## Troca com peça consignada

No relatório do dia da troca, a peça consignada que **voltou** (vendida num dia
anterior) é **abatida** do repasse do fornecedor; a que **saiu** na troca **entra**.
Veja a coluna **± Trocas** e a seção **🔁 Consignados nas trocas**.

## Gerar recibo de consignado

Relatórios → 🎪 Evento → seção **Comissão de consignados** → clique **🖨️**
ao lado do nome do fornecedor.

Escolha o modo:

- **Este evento** — período do relatório aberto
- **Por mês** — selecione mês e ano
- **Por venda** — o sistema lista as vendas do fornecedor; marque uma ou mais e clique **Gerar**

Clique **Gerar** e o PDF é baixado automaticamente.

---

## Mudar as taxas do cartão

## Ocultar detalhe nos cards do relatório

Menu **⚙️ Configurações** → aba **📊 Relatórios**.

Desative **Exibir detalhe nos cards** para que os cards de resumo mostrem só o valor principal, sem a linha com a quantidade de peças e o valor de tabela (bruto). Útil quando o relatório é projetado em tela ou quando a loja prefere um visual mais limpo.

---

## Mudar as taxas do cartão

Menu **⚙️ Configurações** → aba **PDV** → seção **Taxas da maquininha**, no fim da página.

Cinco campos: Pix na chave, Pix na maquininha, Débito, Crédito à vista e
Crédito parcelado. Salve e gere o relatório de evento de novo.

> Já vêm com as taxas da Mercado Pago Smart 2. Só mexa se a operadora reajustar
> ou se você trocar de maquininha. O botão **Restaurar padrão** devolve os
> valores originais.

---

## Importar uma lista de clientes ou funcionários

1. Menu **👥 Clientes** → aba **Importar / Exportar**
2. Baixe o **Modelo Excel** se quiser começar do zero
3. Colunas: **nome** (obrigatória), cpf, telefone, email, endereco, nascimento
   (AAAA-MM-DD), **categoria**, **funcao**, limite_credito, obs
4. Escolha o arquivo e clique em **Importar**

> A **categoria** é criada sozinha se ainda não existir.
> Quem já está cadastrado (mesmo CPF ou mesmo nome) é **atualizado**, não duplicado.

---

## Onde ver os números

- **📊 Painel** — vendas de hoje e do mês, alertas de estoque, resumo geral
- **📈 Relatórios** — vendas por período, fechamento de evento, curva ABC, peças paradas
- **🏆 Ranking** — os mais vendidos por evento, mês ou ano
- **🏢 Estoques (locais)** — onde cada peça está e balanço por local
- **💰 Financeiro** — contas a pagar e receber, fluxo do mês

---

## Problemas comuns

| Situação | Solução |
|---|---|
| "Nenhum caixa aberto" | PDV → **Abrir caixa** |
| "Muitas tentativas erradas" no login | Espere 5 minutos e digite a senha com calma |
| Faixa vermelha no topo | Não feche o sistema e chame o suporte |
| Aviso "Recuperação automática" ao abrir | Confira as últimas vendas antes de continuar |
| Cupom não imprime | Configurações → **🖨️ Impressoras** → verifique a impressora selecionada |
| Painel com número errado | Clique em **📊 Painel** no menu para recarregar |
| Esqueci a senha | Peça a um administrador para redefinir em Configurações → Usuários |
| "Acabou na loja, pegue no almoxarifado" | A peça saiu sem a descida ter sido registrada. Faça a transferência em **🏢 Estoques (locais)** |
| A loja aparece com 0 peças | Normal logo após a atualização. Faça o balanço e desça as peças por romaneio |
| Ranking ou relatório vazio | Você está olhando um período sem venda. Use **Por evento** e escolha um evento da lista |
| Não fecha a cortesia | "Autorizado por" e "Para quem foi" são obrigatórios |
| Pede senha de admin no desconto | Corrigido na 3.3.0 — agora é a sua senha + justificativa |
| Quero cadastrar peça igual a outra | Botão **Duplicar** na linha do produto |
| A cliente perdeu o vale | 🎫 Vales-Troca → **🖨️ 2ª via** (sai com o saldo atual) |
| Escrevi no chat e ninguém viu | Corrigido na 3.6.0 — atualize o aplicativo |
| Não dá para digitar a quantidade | Clique no campo **Qtd**, digite por cima e aperte **Enter** |
| Não acho o botão de troca | Barra de cima do PDV: **🔄 Troca** — ou tecla **F6** |
| "Nenhum caixa aberto" ao trocar | A troca gera uma venda: abra o caixa antes |
| A venda não tem botão 🔄 Trocar | Ela foi cancelada ou já teve tudo devolvido |
| "Este vale-troca venceu em…" | O vale passou do prazo. Ajuste em Configurações → PDV |
| Não consigo fechar a venda com desconto | Precisa de senha de administrador. Chame quem pode liberar |
| Quero vigiar as compras dos funcionários | Marque **👁️ Acompanhar** na categoria e use Relatórios → 👁️ Compras acompanhadas |
| Sumiu o botão de entrada no estoque | A partir da 3.8.0 é só do administrador. Entre com o login de administrador |
| "Apenas o administrador pode fazer isto" | A ação altera o estoque ou mostra quem está conectado |
| Preciso editar as peças de um fornecedor | Produtos → filtro **🤝 Somente consignados** |
| Cortesia de consignado | O fornecedor recebe só o custo — seção 🎁 Cortesias de consignado |
| Peça consignada trocada | Abatida no dia da troca — seção 🔁 Consignados nas trocas |
| A comissão do consignado parece alta | Não é % do preço: é o custo da peça de volta **mais** a fatia do lucro |
| Recibo "Este evento" mostrava vendas erradas | Corrigido na 3.24.0. Atualize o aplicativo |
| Fatia do lucro do consignado com centavos a mais | Corrigido na 3.24.0. Atualize o aplicativo |
| O programa abre pequeno ou some na barra de tarefas | Corrigido na 3.25.19. Ele volta a abrir sempre em tela cheia |
| O recibo do consignado não batia com o relatório | Corrigido na 3.25.20 — os dois mostram os mesmos valores |
| No estoque digitei 20 e virou 120 | Corrigido na 3.25.20: os campos não vêm mais com número pré-preenchido |
| O estoque abria vazio | Desde a 3.25.21 abre com a lista completa em ordem alfabética; os botões de movimentar aparecem só para o administrador |
| Erro "Aborted(OOM)" ao ajustar estoque | Corrigido na 3.25.22 — as fotos saíram do banco; conversão automática com backup |
| Ver a foto da peça no estoque | Desde a 3.25.22 aparece a miniatura ao lado de cada peça |
| Transferi tudo e a origem ficou negativa | Corrigido na 3.25.25 — "Levar tudo" zera a origem de vez; e dá para editar a quantidade na lista |
| Transferir tudo ou vários de uma vez | Na transferência: **📦 Levar tudo da origem** ou **☑️ Selecionar da lista** (marque com caixinhas). Desde a 3.25.23 |
| Cliquei no botão do meio da barra de título e a tela sumiu | Corrigido na 3.25.19: esse botão foi desabilitado. Use só **_** e **X** |
| Quero tirar a qtd de peças e o valor bruto dos cards | Configurações → **📊 Relatórios** → desative **Exibir detalhe nos cards** |
| "Produtos vendidos" soma mais que o faturamento | Desde a 3.9.0 a lista fecha no mesmo valor do topo, com cortesias e descontos abatidos |
| Não acho o botão de preço de custo | Barra do PDV: **🏷️ Preço de custo** — ou **F8** |
| "Sem preço de custo cadastrado" | Preencha o preço de custo da peça em 👗 Produtos |
| Não deixa dar desconto na venda a custo | É proposital: o custo já é o piso |
| Quanto dei de desconto no evento? | Cartão **Total em descontos** no topo do relatório de evento |
| Peça sem foto no catálogo | Sai um desenho cinza. Cadastre a foto em 👗 Produtos, clicando na imagem |
| A foto do catálogo cortou a peça | Ela sai quadrada, cortada pelo centro. Refaça com a peça centralizada |
| Botão de gerar catálogo apagado | Nenhuma categoria marcada. Clique em **Todas** |
| Pendrive de segurança (faixa laranja no rodapé) | Espete o pendrive de novo. Para ligar: Configurações → 💾 Backup → **🔌 Escolher o pendrive** |
| "O arquivo do banco de dados tem um defeito" | Não venda e chame o suporte |
| Caixa novo: instalar o programa | Abra o **Salgueiro Terminal Setup** no caixa; ele acha o escritório sozinho. Escolha as impressoras no ⚙ (canto inferior esquerdo) |
| Caixa "Servidor não encontrado" | Escritório ligado com o sistema aberto? Digite o endereço que aparece em Configurações → 🖥️ Servidor |
| O sistema reabre sozinho depois que fecho | É o modo servidor. Feche com **Fechar o servidor** (30 min sem reabrir) ou desligue em Configurações → 🖥️ Servidor |

---

## Novidades de cada versão

Configurações → **🔄 Atualização**. No lado direito, o quadro **📢 O que mudou**
lista todas as versões e o que cada uma trouxe. A sua aparece com o selo verde
**INSTALADA**. Clique numa versão para ver os detalhes.

---

**Suporte:** ML Lopes Design — mlopesdesign@gmail.com

*Guia referente à versão 3.25.25*
