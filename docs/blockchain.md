# Rede e moeda

**Decidido:** não usar Celo; precisar de stablecoin com entrada e saída por Pix.
**Em aberto:** a rede. O app da carteira está na Base Sepolia de forma provisória.

## Base ou Polygon

| | Base | Polygon |
|---|---|---|
| Stablecoin de real | BRZ | BRLA, BRZ, BRL1; mais histórico |
| Pix com parceiro | Pix ↔ USDC | Pix ↔ BRLA e Pix → USDC |
| Moeda das taxas | ETH | POL |
| Rede de testes | Base Sepolia | Amoy |
| Lista de NFTs na rede de testes | Blockscout funciona | Blockscout não tem; precisa de outro serviço |

A proposta é **Polygon + BRLA**, pelo Pix e pelo real. O custo é achar outra fonte para listar NFTs na Amoy. O motor aceita
qualquer rede compatível com Ethereum: trocar é mudar `networks.ts` e `apps/wallet/src/wallet/config.ts`.

## Taxas

Estimativas de 27/12/2026, com 150 mil unidades de gas para emitir e 2,5 milhões para publicar o contrato. Variam bastante,
e na Base há um pequeno custo extra não incluído.

| Rede | Emitir 1 ingresso | Publicar o contrato |
|---|---|---|
| Base | ~R$ 0,01 | ~R$ 0,14 |
| Polygon | ~R$ 0,01 | ~R$ 0,22 |
| Ethereum | ~R$ 0,06 | ~R$ 0,95 |

As redes de teste são gratuitas. O protótipo não exige investimento.

O app pode pagar a taxa pelo usuário (paymaster), o que exige conta inteligente. A Coinbase anuncia créditos para isso na
Base, mediante candidatura: [Base Gasless Campaign](https://docs.base.org/base-account/more/base-gasless-campaign).

## Leitura de NFTs em produção

O Blockscout recusou acesso automático nas redes principais (erro 403) quando testamos. Antes de ir para mainnet, escolha um
provedor com chave, chamado pela API para a chave não ir no app.

## Contrato do ingresso

Ainda não existe. Pontos para a spec: ERC-721 ou ERC-1155, quem pode emitir, revenda e taxa do organizador, cancelamento,
marcação de uso na portaria e auditoria antes de guardar dinheiro.
