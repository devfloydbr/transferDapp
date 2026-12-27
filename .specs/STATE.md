# STATE

## Decisions

### AD-001: Sair da Celo
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** a nova versão não usa a Celo.
- **Reason:** decisão do Floyd.

### AD-002: Pagamento com stablecoin, com entrada e saída por Pix
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** o app precisa de stablecoin que se compre com Pix e se troque de volta.
- **Reason:** requisito do Floyd. O token próprio TRAN de 2021 não atende.

### AD-003: Recomeçar do zero em monorepo, no mesmo repositório
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** pnpm + Nx, com `apps/mobile` (Expo) e `apps/api` (NestJS). O código de 2021 fica só no histórico.
- **Reason:** decisão do Floyd; segue o padrão do Airsoft Manager.

### AD-004: `@synapseagency/shared-kernel` como base da clean architecture
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** a API usa o pacote na versão exata 0.2.0.
- **Reason:** decisão do Floyd; mesmo núcleo dos outros projetos.

### AD-005: Motor da carteira próprio em `libs/wallet`, sobre viem
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** viem (MIT) como base; Wallet Stack (Apache 2.0) só como referência de fluxo. Chave gerada e guardada no aparelho.
- **Reason:** nenhuma POC de carteira foi encontrada; o motor não prende o projeto a uma rede EVM.

### AD-006: A carteira é um app próprio, "Transfer Wallet"
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** `apps/wallet`, separado do app de eventos; os dois compartilham `libs/theme`, e o motor fica em `libs/wallet`.
- **Reason:** decisão do Floyd.

## Open questions

- **Rede e moeda:** proposta Polygon + BRLA (testnet Amoy), ainda não aprovada.
- **Lista de NFTs:** o Blockscout cobre Base Sepolia, mas não Polygon Amoy, e recusou acesso automático na mainnet (403).
- **Parceiro de Pix:** candidatos Pods, Avenia e Lumx; faltam preço, volume mínimo e exigências.
- **Banco:** Postgres + MikroORM, como no Airsoft? O `mikroorm-kit` publicado ainda depende do `shared-kernel` 0.1.1.
- **Contratos:** o projeto Solidity entra depois de definida a rede.

## Handoff

- **Branch:** `development`, criada de `dev` e só local até o primeiro push.
- **Feito:** monorepo, API com `shared-kernel`, motor da carteira, app Transfer Wallet, skills, agents, guias e `docs/`.
- **Pendente:** tela de envio e teste em aparelho real.
- **Next:** rodar a carteira no Android e especificar o contexto Eventos (`docs/product.md`).
