# @transfer/contracts: guia para agentes

Contratos dos NFTs, em Solidity, para a rede Celo (AD-011). Projeto Nx `contracts`. As regras do `AGENTS.md` da raiz valem aqui.

**Estado:** `TransferTicket`, o contrato do ingresso, testado e publicado na Celo Sepolia
(`0x23ae3e6d24f2a3c02e5436f23328e0c05b2c5fdc`). Falta revisão independente.
Regras em [spec](../../.specs/features/ticket-contract/spec.md) e [design](../../.specs/features/ticket-contract/design.md).

## Ferramentas

- **Hardhat 3** compila, testa, mede e publica; **viem** nos testes em TypeScript; **OpenZeppelin 5** como base.
- **Anvil** é a blockchain local, em modo Celo; **Otterscan** é o painel dela no navegador (precisa de Docker).

## Comandos

- `pnpm nx run contracts:test`: testes em Solidity e TypeScript. `contracts:type-check` compila antes.
- `pnpm contracts:coverage`: cobertura; o painel fica em `libs/contracts/coverage/html/index.html`.
- `pnpm contracts:gas`: custo de cada função.
- `pnpm contracts:chain`: blockchain local (8545) e painel (http://127.0.0.1:5100), só quando o usuário pedir. Ctrl+C encerra
  os dois e apaga os dados.
- `pnpm contracts:demo`: com a rede local aberta, roda o ciclo do ingresso e mostra os links. `CHAIN_RPC_URL` e
  `CHAIN_EXPLORER_URL` apontam para outro Anvil; não escreva aqui o endereço de um servidor privado.
- O mesmo roteiro com `--network celoSepolia` publica na rede de testes. `CONTRACT_ADDRESS=0x…` continua com um contrato já
  publicado pela mesma carteira, sem pagar outra publicação.
- `scripts/issue-ticket.ts`: emite um ingresso de teste para a carteira em `TICKET_TO`, no contrato de `CONTRACT_ADDRESS`.

## Regras

- Contratos, chaves e dinheiro são trabalho do `backend-complex-implementer` (Opus).
- Regra do contrato se testa em `contracts/*.t.sol`, com valores aleatórios; o fluxo completo, em `test/*.test.ts`.
- Só rede local e Celo Sepolia. Não acrescente a rede principal: exige auditoria e ok explícito.
- Solidity 0.8.39: o OpenZeppelin não aceita a 0.9. A versão está em `hardhat.config.ts` e, para o editor, em
  `.vscode/settings.json`: mude as duas juntas.
- Teste novo leva o código da regra no nome (`test_TKT13_…`).
- As contas do Anvil são públicas. Nunca as use fora da rede local.
- Publicar na Celo Sepolia usa `CELO_SEPOLIA_PRIVATE_KEY`, do cofre cifrado do Hardhat. `python3 scripts/new-test-wallet.py`,
  rodado pelo Floyd, cria a carteira e grava a chave sem mostrá-la. Nunca em `.env`, terminal, área de transferência ou chat.
- O `forge-std` vem do repositório oficial no GitHub: o pacote de mesmo nome no npm é de terceiros.
