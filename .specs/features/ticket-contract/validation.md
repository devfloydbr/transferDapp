# Contrato do ingresso Validation

**Date:** 2026-12-27 · **Verdict:** PASS: contrato, rede de testes e galeria da carteira.

**Verifier:** a mesma sessão que escreveu o contrato. Uma revisão independente ainda é necessária antes de dinheiro real.
**Diff:** `libs/contracts`, `libs/wallet/src/networks.ts` e `apps/wallet/src/wallet/config.ts`.

## Evidence

| Requirement | Test | Result |
| --- | --- | --- |
| TKT-01 | `TransferTicket.t.sol:49`, `TransferTicket.t.sol:63`, `TransferTicket.t.sol:68` | PASS |
| TKT-02 | `TransferTicket.t.sol:49` | PASS |
| TKT-03 | `TransferTicket.t.sol:74` | PASS |
| TKT-04 | `TransferTicket.t.sol:74` | PASS |
| TKT-05 | `TransferTicket.t.sol:88` | PASS |
| TKT-06 | `TransferTicket.t.sol:98` | PASS |
| TKT-07 | `TransferTicket.t.sol:105`, `TransferTicket.t.sol:112` | PASS |
| TKT-08 | `TransferTicket.t.sol:119`, `TransferTicket.t.sol:133`, `TransferTicket.t.sol:145` | PASS |
| TKT-09 | `TransferTicket.t.sol:152`, `TransferTicket.t.sol:159` | PASS |
| TKT-10 | `TransferTicket.t.sol:167` | PASS |
| TKT-11 | `TransferTicket.t.sol:177` | PASS |
| TKT-12 | `TransferTicket.t.sol:188` | PASS |
| TKT-13 | `TransferTicket.t.sol:198` | PASS |
| TKT-14 | `TransferTicket.t.sol:212` | PASS |
| TKT-15 | `TransferTicket.t.sol:222` | PASS |
| TKT-16 | `TransferTicket.t.sol:233` | PASS |
| TKT-17 | `TransferTicket.t.sol:242` | PASS |
| TKT-18 | `TransferTicket.t.sol:250`, `TransferTicket.t.sol:261` | PASS |
| TKT-19 | `TransferTicket.t.sol:250` | PASS |
| TKT-20 | `TransferTicket.t.sol:268` | PASS |
| TKT-21 | `TransferTicket.t.sol:268` | PASS |
| TKT-22 | `TransferTicket.t.sol:283` | PASS |
| TKT-23 | `TransferTicket.t.sol:292` | PASS |
| TKT-24 | `TransferTicket.t.sol:315` | PASS |
| TKT-25 | `TransferTicket.t.sol:315`, `TransferTicket.t.sol:326` | PASS |
| TKT-26 | `TransferTicket.t.sol:342` | PASS |
| TKT-27 | `TransferTicket.t.sol:349` | PASS |
| TKT-28 | `TransferTicket.t.sol:368`, `TransferTicket.t.sol:376` | PASS |
| TKT-29 | `TransferTicket.t.sol:119`, `TransferTicket.t.sol:349` | PASS |
| TKT-30 | `TransferTicket.t.sol:383` | PASS |
| TKT-31 | `TransferTicket.t.sol:400` | PASS |
| TKT-32 | `TransferTicket.t.sol:413`, `TransferTicket.t.sol:430` | PASS |
| TKT-33 | `TransferTicket.t.sol:437`, `TransferTicket.t.sol:447` | PASS |
| TKT-34 | `TransferTicket.t.sol:453`, `TransferTicket.t.sol:460` | PASS |
| TKT-35 | `TransferTicket.t.sol:469` | PASS |
| TKT-36 | `TransferTicket.t.sol:492` | PASS |
| TKT-37 | `TransferTicket.t.sol:509` | PASS |
| TKT-38 | `TransferTicket.t.sol:523` | PASS |
| TKT-39 | `TransferTicket.t.sol:534` | PASS |
| TKT-40 | `TransferTicket.t.sol:543` | PASS |
| TKT-47 | `TransferTicket.t.sol:552` | PASS |
| TKT-48 | `TransferTicket.t.sol:567` | PASS |
| TKT-49 | `TransferTicket.t.sol:575` | PASS |
| TKT-50 | `TransferTicket.t.sol:581` | PASS |
| TKT-51 | `TransferTicket.t.sol:587` | PASS |
| TKT-52 | `TransferTicket.t.sol:598` | PASS |
| TKT-41 | `libs/contracts/test/lifecycle.test.ts` | PASS na rede local e na Celo Sepolia (2026-12-27, contrato `0x23ae3e6d24f2a3c02e5436f23328e0c05b2c5fdc`) |
| TKT-42 | `libs/contracts/test/lifecycle.test.ts` | PASS |
| TKT-43 | `libs/contracts/scripts/demo.ts` | PASS: código-fonte verificado no Blockscout |
| TKT-44 | `libs/contracts/hardhat.config.ts` | PASS: a chave está no cofre do Hardhat, fora do repositório |
| TKT-45 | `libs/wallet/src/networks.ts` | PASS: ingresso nº 2 visto na prévia web da carteira em 2026-12-27, com evento, lote e número |
| TKT-46 | `libs/wallet/src/nfts.test.ts` | PASS no motor; a tela já separa falha de galeria vazia |

## Discrimination sensor

52 mudanças propositais, uma por vez, em cópias descartadas (retirar assinatura, prazo, papel, pausa, limite e trava): 49
detectadas na primeira rodada. As 3 restantes (nomes de estado e identificação ERC-721) ganharam teste e passaram a ser
detectadas.
