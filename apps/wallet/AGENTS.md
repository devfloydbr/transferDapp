# Carteira do Transfer: guia para agentes

Carteira e álbum de NFTs: ingressos, figurinhas e fotos autografadas. Expo 57 / React Native, Expo Router, NativeWind,
TanStack Query. Projeto Nx `wallet-app` (`wallet` é a lib). As regras do `AGENTS.md` da raiz valem aqui.

**Estado:** cria e importa carteira, mostra saldo, endereço, galeria e frase de recuperação. Falta enviar, rodar em
aparelho real e criar o álbum (proposta em `docs/product.md`). Este app será unido ao `apps/mobile` (AD-009).

## Estrutura

- `index.js`: instala `crypto.getRandomValues` **antes** do Expo Router. Não mude a ordem: o Hermes não tem Web Crypto.
- `src/app/`: `welcome` e `import` (sem carteira); `index` e `backup` (com carteira). `Stack.Protected` decide.
- `src/wallet/`: `WalletProvider` (única porta para o `WalletVault`), `secret-store`, `config` (rede).
- `src/ui/`: só o que é da carteira (`NftCard`, `TicketNftCard`, `useScreenPrivacy`). O resto vem de `@transfer/ui-native`; o `content` do
  `tailwind.config.js` precisa incluir o `src` dela, senão as classes somem sem erro.
- `*.web.ts`: a web é só prévia de tela. A carteira fica em memória e some ao recarregar.

## Comandos

- `pnpm wallet:dev`: Metro na porta 8084, só quando o usuário pedir.
- `pnpm nx run wallet-app:type-check` · `pnpm nx run wallet-app:export-android`.
- Prévia web: `pnpm exec expo export --platform web --output-dir <pasta temporária>` e sirva a pasta em `127.0.0.1`.

## Regras

- O nome público é **Transfer**; não crie marca própria para a carteira.
- Não renomeie as chaves do cofre (`transfer.wallet.*`): uma carteira já criada deixaria de ser encontrada.
- O contexto expõe só o endereço. A conta que assina (`vault.load()`) é carregada na hora de assinar e não fica em estado.
- Tela que mostra ou recebe a frase usa `useScreenPrivacy()`.
- Falha do armazenamento seguro **nunca** pode parecer "sem carteira": a pessoa criaria outra e perderia a primeira.
- Falha de rede não pode parecer saldo zero nem galeria vazia.
- NFT é conteúdo de terceiros: qualquer um envia. Não abra links nem execute nada que venha dele.
- Teste com a frase pública do Hardhat (`test test … junk`). Nunca com carteira real.
