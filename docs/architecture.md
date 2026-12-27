# Arquitetura

Monorepo pnpm + Nx.

```
apps/mobile ──► libs/ui-native ──► libs/tokens
apps/wallet ──► libs/ui-native ──► libs/tokens
            └─► libs/wallet ──► viem ──► RPC da rede
                            └─► Blockscout (lista de NFTs)
libs/design-system (web, ainda sem app) ──► libs/tokens
apps/api ─────► @synapseagency/shared-kernel
```

Hoje os apps não falam com a API. O `apps/mobile` ainda não usa o motor da carteira. Os dois apps serão unidos em um
só, o Transfer (AD-009 em [`STATE.md`](../.specs/STATE.md)).

## Projetos

| Pasta | Projeto Nx | Pacote |
|---|---|---|
| `apps/mobile` | `mobile` | `@transfer/mobile` |
| `apps/wallet` | `wallet-app` | `@transfer/wallet-app` |
| `apps/api` | `api` | `@transfer/api` |
| `libs/wallet` | `wallet` | `@transfer/wallet` |
| `libs/tokens` | `tokens` | `@transfer/tokens` |
| `libs/ui-native` | `ui-native` | `@transfer/ui-native` |
| `libs/design-system` | `design-system` | `@transfer/design-system` |

## Design system

- **`tokens`**: cores, fontes, cantos, tempos de animação e os contornos da logo. Não conhece tela.
- **`ui-native`**: componentes do celular, em NativeWind e Reanimated.
- **`design-system`**: componentes da web, em Chakra UI e Framer Motion, para os futuros painéis de organizador, portaria e bar.

A logo é um desenho próprio em `libs/tokens/brand.js`; os SVGs prontos ficam em `libs/tokens/assets`.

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
