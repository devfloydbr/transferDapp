# STATE

## Decisions

### AD-001: Sair da Celo
- **Date:** 2026-12-27 · **Status:** superseded by AD-011
- **Decision:** a nova versão não usa a Celo.
- **Reason:** decisão do Floyd.

### AD-002: Pagamento com stablecoin, com entrada e saída por Pix
- **Date:** 2026-12-27 · **Status:** superseded by AD-012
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
- **Date:** 2026-12-27 · **Status:** superseded by AD-009
- **Decision:** `apps/wallet`, separado do app de eventos; os dois compartilham `libs/theme`, e o motor fica em `libs/wallet`.
- **Reason:** decisão do Floyd.

### AD-007: Moedinhas e NFTs criadas pelo público
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** o TRAN pode voltar, refeito do zero, e pode haver mais de uma moedinha; fabricar NFT é pago; o artista pode
  autografar a NFT do fã. Entrada e saída por Pix seguem a AD-012.
- **Reason:** decisão do Floyd no brainstorm. Regras propostas, ainda não aprovadas, em `docs/product.md`.

### AD-008: Álbum de NFTs, separado de evento
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** haverá álbuns de figurinhas NFT, que não dependem de um evento; Transfer e marketplace são partes separadas;
  figurinha de missão não é por sorte. Desde a AD-009, a separação é no código: tudo fica no mesmo app.
- **Reason:** decisão do Floyd.

### AD-009: Um app só, chamado Transfer
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** eventos, ingressos, álbum, marketplace e carteira ficam no mesmo app, "Transfer". O motor continua
  separado em `libs/wallet`.
  Substitui a AD-006 e descarta o nome AlbumWallet, que chegou a ser escolhido no mesmo dia.
- **Reason:** decisão do Floyd: dois produtos não compensam. Um app evita duas instalações e a conexão entre eles.
- **Trade-off:** o app de ingressos passa a seguir também as regras das lojas para carteiras.
- **Proposta:** `apps/wallet`, que já funciona, serve de base, e o resultado fica em `apps/mobile`. União ainda não feita.

### AD-010: Marca nova e design system em três bibliotecas
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** logo com o "T" de bilhete e o canhoto se soltando, em letras próprias; paleta de sálvia, castanho e verde-mata;
  Google Sans (OFL) na interface. `libs/tokens`, `libs/ui-native` e `libs/design-system`, com Storybook, no padrão do Arco.
  Animação com Framer Motion na web e Reanimated no celular.
- **Reason:** decisão do Floyd. A Anime.js foi avaliada e descartada: não roda no React Native e seria uma biblioteca a mais.
- **Trade-off:** `design-system` ainda não tem app que o use; serve aos futuros painéis web.

### AD-011: Rede Celo
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** os NFTs ficam na Celo; os testes, na rede de testes dela. Substitui a AD-001.
- **Reason:** decisão do Floyd, depois de vermos que cerca de 96% do BRLA emitido está na Celo e que o emissor documenta Pix ↔ BRLA nela.
- **Trade-off:** a carteira aponta para a Celo Sepolia e já mostrou um ingresso real, na prévia web; falta em aparelho.

### AD-012: Pix nas duas pontas primeiro, BRLA depois
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** quem compra paga Pix e quem vende recebe em reais, na venda e na revenda. O contrato só emite e transfere o NFT.
  O BRLA entra depois, como opção, com parceiro autorizado. Substitui a AD-002.
- **Reason:** decisão do Floyd. Converter exige verificar a identidade de cada pessoa, o que atrapalha a compra.
- **Trade-off:** sem stablecoin, dinheiro e NFT não trocam de mãos na mesma operação: o Transfer coordena. A revenda depende de
  consulta jurídica e de o provedor de Pix aceitar o repasse entre pessoas.

### AD-013: A pessoa vê só reais; o Transfer paga a taxa da rede
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** nada é cobrado em ETH, CELO ou outra moeda que oscila. O Transfer envia as transações e paga a taxa da rede.
- **Reason:** decisão do Floyd: o preço precisa ficar parado e a pessoa não precisa entender de crypto.

### AD-014: Bar em reais, em três etapas
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** primeiro, Pix por pedido e fichas compradas antes; depois, saldo em reais com regras (`docs/product.md`), guardado
  pelo organizador ou por parceiro autorizado; BRLA só se o saldo precisar circular entre eventos. Sem moeda própria.
- **Reason:** decisão do Floyd. Moeda própria não resolve quem guarda o dinheiro e traz risco legal.

### AD-015: Contratos em Solidity, com Hardhat 3 e OpenZeppelin
- **Date:** 2026-12-27 · **Status:** active
- **Decision:** `libs/contracts`, Solidity 0.8.39, OpenZeppelin 5 e viem. Contrato não atualizável; antes do fim do evento, o
  ingresso só muda de carteira com assinatura do dono. Revenda limitada ao preço do lote; depois do evento, transferência livre.
- **Reason:** decisão do Floyd ao aprovar a spec do ingresso.

## Open questions

- **Nome:** "Transfer" ainda não foi pesquisado como marca nem nas lojas. Conferir antes de publicar.
- **Lojas:** regras atuais da Apple e do Google para app com carteira e venda de NFT.
- **Lista de NFTs:** o Blockscout da Celo Sepolia listou o nosso ingresso. Ele recusou acesso automático em mainnets (403).
- **Parceiro de câmbio (só para o BRLA):** Avenia é a primeira opção; faltam preço, volume mínimo, exigências e a situação no Banco Central.
- **Provedor do Pix:** confirmar o repasse a organizador, artista e fã, e se o banco aceita este tipo de negócio.
- **Banco:** Postgres + MikroORM, como no Airsoft? O `mikroorm-kit` publicado ainda depende do `shared-kernel` 0.1.1.
- **Produto:** percentuais, limites de raridade e regras das moedinhas são propostas (`docs/product.md`).

## Handoff

- **Branch:** `development`, com a visão do produto, o design system, o contrato e o ingresso na galeria.
- **Feito:** monorepo, API com `shared-kernel`, motor da carteira, app da carteira, skills, agents, guias e `docs/`.
- **Pendente:** tela de envio e teste em aparelho real.
- **Contrato:** `TransferTicket` testado e publicado na Celo Sepolia, com ingresso visto na carteira (`.specs/features/ticket-contract`). Falta revisão independente.
- **Next:** unir `apps/wallet` e `apps/mobile` (AD-009), rodar no Android e especificar o contexto Eventos (`docs/product.md`).
