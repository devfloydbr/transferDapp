# Transfer: guia para agentes

App de eventos em que o ingresso é um NFT na carteira do usuário. Nasceu no hackathon "DeFi para o Brasil" (Celo,
nov/2021) e está sendo modernizado. **Repositório público**: nada de segredo, dado pessoal ou detalhe de infraestrutura.

## A ideia

O ingresso é a porta de entrada: a pessoa vai ao evento, ganha brindes, cria NFTs de fotos, recebe o autógrafo do artista e
guarda ou vende. Ataca ingresso falso, cambista, taxa alta e revenda insegura. Visão, decisões e propostas em
`docs/product.md`: **o que está marcado como proposta não é requisito**; confirme com o Floyd e faça a spec antes de codar.

- Preços em reais; moedinha não substitui o real. Dinheiro não compra raridade.
- Só a chave do artista prova o autógrafo; o desenho salvo não prova nada.
- Produto e marca são um só: **Transfer** (AD-009 e AD-010). Não crie nome, logo ou paleta para uma parte do app.

## Mapa

Monorepo pnpm + Nx, recomeçado do zero em 2026-12-27. O app de 2021 está só no histórico do Git (branch `dev`).

- `apps/mobile`: app Expo 57 / React Native, Expo Router (`src/app`), NativeWind.
- `apps/wallet`: app da carteira (projeto Nx `wallet-app`), que será unido ao `apps/mobile`: o público terá **um app só, o
  Transfer** (AD-009). A web é só prévia de tela: a carteira fica em memória.
- `apps/api`: API NestJS 11, com `@synapseagency/shared-kernel` como base de clean architecture.
- `libs/wallet`: motor da carteira, sem telas, sobre o [viem](https://github.com/wevm/viem): cria/importa, assina, saldos e
  NFTs. O app fornece o armazenamento seguro (`SecretStore`). Só testnets.
- `libs/contracts`: contratos em Solidity para a Celo, com Hardhat 3: o ingresso (`TransferTicket`), publicado só na rede de testes.
- `libs/tokens`: marca, cores, fontes, cantos e tempos de animação. Fonte única dos valores visuais.
- `libs/ui-native`: componentes do celular (React Native + NativeWind), usados pelos dois apps.
- `libs/design-system`: componentes da web (Chakra UI 3), para o futuro painel de organizador, portaria e bar. Ainda não há
  app web.
- `libs/*`: código compartilhado; criar só quando dois projetos precisarem dele.
- `docs/`: produto, arquitetura, carteira, rede, pagamentos e desenvolvimento. Índice em `docs/README.md`.
- `.specs/STATE.md`: decisões e próximo passo. Leia antes de propor arquitetura.

Cada app e lib tem seu `AGENTS.md`: leia o do projeto antes de mexer nele. Mudou comportamento, comando ou decisão → atualize
o guia, o `docs/` ou o `STATE.md` no mesmo trabalho.

## Clean architecture na API

Cada contexto em `apps/api/src/core/<contexto>/`, com `domain`, `application` e `infra`; controllers e módulos Nest
ficam fora de `core`, em `apps/api/src/<contexto>/`. A dependência aponta para dentro: `domain` não importa Nest, ORM
nem SDK de blockchain.

Entidade, agregado, value object, repositório, use case, evento de domínio e erros vêm do `shared-kernel`: não recrie.
Falta algo no pacote → proponha a mudança nele, não uma cópia aqui.

## Comandos

- `pnpm install`; `pnpm api:dev` (porta 3340); `pnpm mobile:dev` (Metro na 8083); `pnpm wallet:dev` (8084).
- Storybook: `pnpm ds:dev` (web, 6017) e `pnpm ds:native` (celular, 6016). Com os dois abertos, o da web mostra ambos.
- Contratos: `pnpm contracts:chain` (blockchain local e painel, 5100), `contracts:demo`, `contracts:coverage`, `contracts:gas`.
- Checagens: `pnpm type-check`, `pnpm test`, `pnpm build`, `pnpm format:check`.
- Só um projeto: `pnpm nx run <projeto>:<target>`; os targets estão no `project.json` de cada um. Bundle
  Android sem abrir o Metro: `pnpm nx run mobile:export-android`.

## Interface

- Valor visual vem de `@transfer/tokens`; componente, de `@transfer/ui-native` ou `@transfer/design-system`. Antes de criar um,
  veja se já existe; o que servir a mais de uma tela entra na lib, com story.
- Celular e web não compartilham componente, só tokens. Mudou um que existe nos dois (`Button`, `Logo`, `Notice`,
  `TextField`) → confira o outro.
- Animação: Reanimated no celular, Framer Motion (`motion/react`) na web, com os tempos de `motion` em `@transfer/tokens`.
  Não adicione outra biblioteca de animação.
- Animar só com motivo: abrir o app (o canhoto da logo se solta), entrar no evento (o canhoto do ingresso destaca) e colar
  figurinha. Respeite sempre "reduzir movimento".

## Regras de trabalho

- PT-BR na conversa, nas specs e na UI; inglês em pastas, arquivos, identificadores, branches e commits.
- **Specs primeiro** em mudança grande: skill `tlc-spec-driven`. Spec nova só é implementada depois de aprovada.
- **Git**: skill `gitflow`. Commits assinados por GPG, `git add <caminhos>`, sem push sem ok explícito.
- Metro, Storybook, blockchain local, emulador e build nativo só quando o usuário pedir; o notebook tem pouca memória. Gates leves, só do que
  mudou.
- API de biblioteca de crypto muda rápido: confira a documentação atual antes de codar.

## Segurança

- Chave privada e frase de recuperação são geradas e ficam **só no aparelho**, em armazenamento seguro do sistema.
  Nunca em AsyncStorage, servidor, log, analytics ou Git.
- As chaves que estão no histórico de 2021 são públicas: considere-as comprometidas e não reutilize.
- Desenvolvimento só em testnet. Transação ou contrato em mainnet exige ok explícito para aquela ação.
- O app não faz conversão Pix ↔ crypto nem guarda fundos de terceiros: isso é de parceiro autorizado.

## Modelo por tipo de implementação

- Backend fácil/médio → `backend-implementer` (Sonnet).
- Contratos, chaves, dinheiro, Pix, autenticação → `backend-complex-implementer` (Opus).
- Todo frontend → `frontend-implementer` (Opus).

Classifique cada unidade antes de codar; na dúvida, o complexo. Sessão em outro modelo → delegue ao agent. Edição
trivial fica na própria sessão.

## Skills

- `gitflow`, `tlc-spec-driven`: processo.
- `ui-ux-pro-max`, `frontend-design`: princípios de UI.
- `agent-device`, `android-emulator`, `dogfood`: dirigir e testar o app no Android (ficam em `.agents/skills/`)
- As pastas `.claude/skills` e `.agents/skills` se apontam por links: a mesma skill serve ao Claude Code e ao Codex.

## Servidores MCP

- `.mcp.json` (versionado, público): `figma` e `chrome-devtools`, este para conferir a prévia web. Nunca ponha ali IP,
  token ou servidor privado.
- Os privados vêm da configuração global do usuário, não deste repositório: `software-architecture-rag` para arquitetura,
  DDD e padrões; `pm-bpm-rag` para gestão de projetos e processos. Podem faltar em outra máquina: siga sem eles e avise.

## Grafo (graphify)

Durante o trabalho, só leitura (`graphify query "<pergunta>" --budget 1500`), se `graphify-out/` existir. Atualizar só
no fim da branch, antes do merge em `development`, com `graphify-ollama finish`: LLM só no Ollama local, nunca pago. Se
o wrapper parar por falta de memória, diga o que está consumindo e pergunte; nunca mate processos.
