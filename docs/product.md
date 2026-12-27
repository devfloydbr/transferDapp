# Produto

**Transfer** é o app de eventos: a pessoa encontra um evento e compra o ingresso. **Transfer Wallet** é a carteira onde o
ingresso fica, como NFT, ao lado de outros colecionáveis.

## Princípios

- Quem compra não precisa entender de crypto. O app fala "ingresso" e "saldo em reais".
- O ingresso é da pessoa: a chave fica no aparelho dela, não conosco.
- Pagar e receber passa por Pix. Ver [payments.md](payments.md).
- Sem moeda própria. O TRAN de 2021 traria custo, liquidez e questões jurídicas sem melhorar o ingresso.

## O que existe

| Parte | Estado |
|---|---|
| Transfer (`apps/mobile`) | Casca com as abas Eventos e Carteira |
| Transfer Wallet (`apps/wallet`) | Cria, importa, saldo, galeria e frase; falta enviar e testar em aparelho |
| API (`apps/api`) | Só a verificação de saúde |
| Contrato do ingresso | Não começou |

## Ordem sugerida

1. **Carteira no celular:** rodar no Android, confirmar armazenamento seguro, bloqueio de captura e velocidade.
2. **Eventos:** criar evento, definir tipos de ingresso e listar no app. Não depende de blockchain.
3. **Ingresso NFT em testnet:** contrato, emissão e exibição na carteira.
4. **Compra simulada:** "real de teste" e Pix simulado.
5. **Entrada no evento:** validar o ingresso na portaria.
6. **Parceiro de Pix**, consulta jurídica e piloto com um evento pequeno.

A ordem é uma proposta. Cada funcionalidade começa por uma spec aprovada.

## Em aberto

- Como o Transfer e a Transfer Wallet se conectam: login pela carteira, link entre os apps ou WalletConnect.
- Se quem não tem a carteira instalada pode comprar mesmo assim.
- Regras de revenda, transferência e cancelamento.
- Quem cria eventos e como é aprovado.
- Como a portaria valida sem sinal e impede o uso de captura de tela.
