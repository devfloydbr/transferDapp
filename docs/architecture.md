# Arquitetura

Monorepo pnpm + Nx.

```
apps/mobile ──► libs/theme
apps/wallet ──► libs/theme
            └─► libs/wallet ──► viem ──► RPC da rede
                            └─► Blockscout (lista de NFTs)
apps/api ─────► @synapseagency/shared-kernel
```

Hoje os apps não falam com a API. O `apps/mobile` ainda não usa o motor da carteira.

## Projetos

| Pasta | Projeto Nx | Pacote |
|---|---|---|
| `apps/mobile` | `mobile` | `@transfer/mobile` |
| `apps/wallet` | `wallet-app` | `@transfer/wallet-app` |
| `apps/api` | `api` | `@transfer/api` |
| `libs/wallet` | `wallet` | `@transfer/wallet` |
| `libs/theme` | sem targets | `@transfer/theme` |

## API: clean architecture

```
apps/api/src/
  core/<contexto>/domain        entidades, value objects, eventos, contratos de repositório
  core/<contexto>/application   use cases
  core/<contexto>/infra         banco, blockchain, serviços externos
  <contexto>/                   controllers, DTOs e módulo Nest
```

A dependência aponta para dentro: `infra` conhece `domain`, nunca o contrário. Os blocos de base vêm do
[`@synapseagency/shared-kernel`](https://www.npmjs.com/package/@synapseagency/shared-kernel). Falta algo nele: proponha a
mudança no pacote, sem copiar para cá.

O banco ainda não foi escolhido. Se for Postgres com MikroORM, atualize e publique antes o `@synapseagency/mikroorm-kit`: a
versão publicada (0.0.2) está atrás da local, que ainda depende do `shared-kernel` 0.1.1.

## Onde fica cada responsabilidade

- **Chave e assinatura:** só no aparelho, em `libs/wallet`. A API nunca vê a chave.
- **Propriedade do ingresso:** na blockchain.
- **Evento, preço, pedido e pagamento:** na API.
- **Pix e conversão:** no parceiro autorizado.

Pix e blockchain confirmam em tempos diferentes. Todo fluxo entre os dois precisa de idempotência e reconciliação.
