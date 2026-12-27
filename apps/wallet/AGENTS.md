# Transfer Wallet: guia para agentes

Carteira de NFTs e ingressos. Expo 57 / React Native, Expo Router, NativeWind, TanStack Query. Projeto Nx `wallet-app`
(`wallet` é a lib). As regras do `AGENTS.md` da raiz valem aqui.

**Estado:** cria e importa carteira, mostra saldo, endereço, galeria e frase de recuperação. Falta enviar e rodar em
aparelho real.

## Estrutura

- `index.js`: instala `crypto.getRandomValues` **antes** do Expo Router. Não mude a ordem: o Hermes não tem Web Crypto.
- `src/app/`: `welcome` e `import` (sem carteira); `index` e `backup` (com carteira). `Stack.Protected` decide.
- `src/wallet/`: `WalletProvider` (única porta para o `WalletVault`), `secret-store`, `config` (rede).
- `src/ui/`: `Button`, `Screen`, `NftCard`, `useScreenPrivacy`.
- `*.web.ts`: a web é só prévia de tela. A carteira fica em memória e some ao recarregar.

## Comandos

- `pnpm wallet:dev`: Metro na porta 8084, só quando o usuário pedir.
- `pnpm nx run wallet-app:type-check` · `pnpm nx run wallet-app:export-android`.
- Prévia web: `pnpm exec expo export --platform web --output-dir <pasta temporária>` e sirva a pasta em `127.0.0.1`.

## Regras

- O contexto expõe só o endereço. A conta que assina (`vault.load()`) é carregada na hora de assinar e não fica em estado.
- Tela que mostra ou recebe a frase usa `useScreenPrivacy()`.
- Falha do armazenamento seguro **nunca** pode parecer "sem carteira": a pessoa criaria outra e perderia a primeira.
- Falha de rede não pode parecer saldo zero nem galeria vazia.
- NFT é conteúdo de terceiros: qualquer um envia. Não abra links nem execute nada que venha dele.
- Teste com a frase pública do Hardhat (`test test … junk`). Nunca com carteira real.
