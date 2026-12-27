# @transfer/wallet: guia para agentes

Motor da carteira, sem telas e sem React, sobre o [viem](https://github.com/wevm/viem). Projeto Nx `wallet`. As regras do
`AGENTS.md` da raiz valem aqui. Desenho e motivos: `docs/wallet.md`.

## Módulos

- `account.ts`: frase de 12 palavras e conta, no caminho padrão do Ethereum.
- `vault.ts`: `WalletVault` cria, importa, abre e remove; `SecretStore` é a porta que o app implementa.
- `networks.ts`: redes. **Só testnets**; mainnet é decisão do Floyd, não ajuste de configuração.
- `client.ts`: saldos e envios (moeda, ERC-20, ERC-721, ERC-1155).
- `nfts.ts`: lista pelo Blockscout; nome e imagem pelo contrato.
- `tickets.ts`: ingresso do Transfer. Só vale o contrato em `networks.ts`; o estado vem de `statusOf`, nunca do metadado.

## Comandos

- `pnpm nx run wallet:test` · `pnpm nx run wallet:type-check`. Não há build: os apps consomem o TypeScript.

## Regras

- Roda no Hermes: nada de API do Node em `src/`, fora dos testes. API da web nova: confira se o Expo a oferece.
- `vault` nunca sobrescreve uma carteira existente.
- Valores são `bigint`. Leituras são agrupadas por multicall: o RPC público bloqueia rajadas.
- Erro de rede é exceção, nunca lista vazia ou saldo zero.
- URL de NFT só passa se for `https:`, `ipfs:` ou `data:` do tipo esperado.
- Teste não acessa a rede: simule o transporte ou o `fetch`. Mudou envio → o teste decodifica a transação assinada.
- `viem` e `@scure/bip39` em versão exata. Atualizou → leia as mudanças e rode os testes.
