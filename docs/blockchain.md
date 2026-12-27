# Rede e moeda

**Decidido em 27/12/2026:** os NFTs ficam na **Celo** (AD-011). A compra e a venda são em reais, por Pix; a stablecoin de real
**BRLA** entra depois, como opção (AD-012).

A carteira usa a **Celo Sepolia**, a rede de testes. O [Blockscout](https://celo-sepolia.blockscout.com) dela responde à consulta
de NFTs e já listou um ingresso nosso.

A pessoa nunca paga em CELO ou ETH: o Transfer envia as transações e paga a taxa da rede (AD-013).

## Por que Celo e BRLA

Quantidade de BRLA emitida, lida nos contratos em 27/12/2026:

| Rede | BRLA |
|---|---|
| Celo | ~483 milhões |
| Polygon | ~18 milhões |
| Gnosis | ~3 milhões |

Isso mostra onde a moeda está, não quanto é usada. A moeda de real da própria Celo (BRLm) foi descartada: tem
[pouca circulação](https://defillama.com/token/BRLM) e não achamos entrada por Pix.

## Taxas

Estimativas de 27/12/2026, com 150 mil unidades de gas para emitir e 2,5 milhões para publicar o contrato. Variam bastante,
e na Base há um pequeno custo extra não incluído.

| Rede | Emitir 1 ingresso | Publicar o contrato |
|---|---|---|
| Base | ~R$ 0,01 | ~R$ 0,14 |
| Polygon | ~R$ 0,01 | ~R$ 0,22 |
| Ethereum | ~R$ 0,06 | ~R$ 0,95 |

As taxas da Celo ainda não foram medidas. As redes de teste são gratuitas. O protótipo não exige investimento.

O app pode pagar a taxa pelo usuário (paymaster), o que exige conta inteligente. A Coinbase anuncia créditos para isso na
Base, mediante candidatura: [Base Gasless Campaign](https://docs.base.org/base-account/more/base-gasless-campaign).

## Leitura de NFTs em produção

O Blockscout recusou acesso automático nas redes principais (erro 403) quando testamos. Antes de ir para mainnet, escolha um
provedor com chave, chamado pela API para a chave não ir no app.

## Contrato do ingresso

`TransferTicket`, em `libs/contracts`, está testado e publicado na Celo Sepolia, em
[`0x23ae…5fdc`](https://celo-sepolia.blockscout.com/address/0x23ae3e6d24f2a3c02e5436f23328e0c05b2c5fdc). Regras na
[spec](../.specs/features/ticket-contract/spec.md) e funcionamento no [design](../.specs/features/ticket-contract/design.md).

| Operação | Gas |
|---|---|
| Publicar o contrato | ~3,3 milhões |
| Emitir um ingresso | ~141 mil |
| Presentear | ~109 mil |
| Anunciar | ~96 mil |
| Confirmar a venda | ~84 mil |
| Marcar a entrada | ~44 mil |

Falta medir o preço em reais na Celo. Antes da rede principal: auditoria, revisão independente e administração por carteira com
várias assinaturas.
