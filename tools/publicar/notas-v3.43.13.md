## v3.43.13 - Relatório de Evento: os totais passam a bater

## O que mudou
- O card "Faturamento bruto" passou a se chamar "Faturamento do período" (tela, impressão/PDF e Excel).
- O card "Vendas e trocas" agora é exatamente o Faturamento do período mais a diferença das trocas. Antes o lado dos consignados somava o repasse ao fornecedor, e a conta não fechava.
- As peças de consignado que entram e saem numa troca contam pelo valor de venda, não pelo repasse.

## Como atualizar
1. Baixe o `resources.neu` abaixo
2. Substitua em `%LOCALAPPDATA%\SalgueiroGestao\resources.neu`
3. Reinicie o aplicativo

Ou aguarde a notificação automática dentro do app.

## Arquivo
- `resources.neu` - SHA256: `96c8b5a6d80af9589d48cbdf3db9a25710fdbce7381b0536c8e67c5b6b749a8b`
