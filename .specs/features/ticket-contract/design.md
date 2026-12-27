# Contrato do ingresso Design

**Spec**: `.specs/features/ticket-contract/spec.md`
**Status**: Approved (2026-12-27)

## Architecture Overview

Um contrato, `TransferTicket`, atende todos os eventos. A pessoa só assina; a API envia a transação e paga a taxa.

```mermaid
sequenceDiagram
    participant V as Vendedor (app)
    participant A as API (operador)
    participant C as TransferTicket
    participant P as Comprador
    V->>A: anúncio assinado
    A->>C: list
    P->>A: Pix confirmado
    A->>C: confirmSale
    C->>P: ingresso
```

O estado (`statusOf`) é calculado na leitura, a partir do relógio e do que foi gravado. Assim, vencer um anúncio, terminar ou
cancelar um evento não exige uma transação por ingresso.

## Alternatives

| Caminho | Por que não |
| --- | --- |
| Um contrato por evento | Custa mais e a carteira precisaria conhecer cada um |
| Contrato atualizável | O Transfer poderia mudar a regra de quem já comprou |
| ERC-1155 | Cada ingresso tem número, dono e estado próprios; ERC-721 é o formato natural |

## Components

- **`libs/contracts/contracts/TransferTicket.sol`**: ERC-721, papéis, pausa e EIP-712 do OpenZeppelin; regras próprias só para lote,
  estado e transferência.
- **`libs/contracts/scripts/lifecycle.ts`**: o ciclo completo, usado pelo teste e pela demonstração.
- **`libs/contracts/scripts/demo.ts`**: roda o ciclo na rede local ou na Celo Sepolia, mostra os links e verifica o código.
- **`libs/wallet/src/networks.ts`**: Celo Sepolia, usada por `apps/wallet`.

## Assinaturas (EIP-712)

Domínio `Transfer Ticket`, versão `1`, rede e endereço do contrato.

- `Gift(uint256 ticketId,address to,uint256 nonce,uint64 deadline)`
- `Listing(uint256 ticketId,uint64 priceCents,uint256 nonce,uint64 listedUntil)`

`nonce` é do ingresso e cresce a cada uso e a cada mudança de carteira. Por isso uma assinatura vale uma vez e morre quando o
ingresso muda de dono.

## Risks & Concerns

| Concern | Location | Impact | Mitigation |
| --- | --- | --- | --- |
| O contrato não vê o Pix | `TransferTicket.sol`, `confirmSale` | A API pode entregar um ingresso anunciado sem pagamento | A API guarda a prova de cada Pix; o dono assina preço e prazo |
| Chave do operador vazada | papéis | Emissão e cancelamento falsos, e entrega de ingressos anunciados | Pausar e retirar o papel; ingresso não anunciado não se move |
| Administrador é uma chave só | construtor | Perda ou vazamento compromete os papéis | Antes da rede principal, carteira com várias assinaturas |
| Metadados guardados pelo Blockscout | `tokenURI` | O estado mostrado ali pode ficar velho | O app lê `statusOf`, nunca o metadado, para decidir |
| Horário vem do bloco | `statusOf` | Diferença de segundos | Irrelevante para prazos de horas |

## Tech Decisions

| Decision | Choice | Rationale |
| --- | --- | --- |
| Emissão | `_mint`, não `_safeMint` | Carteira que é contrato poderia recusar um ingresso já pago |
| Metadados | JSON dentro do contrato | O ingresso continua legível sem servidor nosso |
| Compilador | Solidity 0.8.39 | A 0.9 não é aceita pelo OpenZeppelin 5.6 |
