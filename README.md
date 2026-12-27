# Transfer

App de eventos em que o ingresso é um NFT na carteira de quem comprou.

O projeto nasceu no hackathon "DeFi para o Brasil", em 2021, e está sendo refeito do zero.

## Estrutura

- `apps/mobile`: aplicativo (Expo, React Native)
- `apps/wallet`: Transfer Wallet, a carteira (Expo, React Native)
- `apps/api`: API (NestJS)
- `libs/wallet`: motor da carteira ([viem](https://github.com/wevm/viem))

A documentação completa está em [docs](docs/README.md).

## Como rodar

Você precisa do Node 24 e do pnpm 10.

```bash
pnpm install
pnpm api:dev      # http://localhost:3340/health
pnpm mobile:dev   # Metro na porta 8083
pnpm wallet:dev   # Metro na porta 8084
```

## Checagens

```bash
pnpm type-check
pnpm test
pnpm build
```
