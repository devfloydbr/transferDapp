# Contrato do ingresso Specification

**Status:** aprovada pelo Floyd · **Data:** 2026-12-27 · **Porte:** grande (pede design e tarefas)

## Problem Statement

O ingresso do Transfer é um NFT, mas ainda não existe contrato. Sem ele não dá para provar quem é o dono, impedir ingresso
falso nem controlar a revenda. Esta entrega cria o contrato e o testa na rede de testes da Celo, com o Pix simulado.

## Goals

- [ ] Um ingresso percorre emissão, revenda, entrada e lembrança na rede de testes da Celo.
- [ ] Ninguém, nem o Transfer, consegue tirar um ingresso da carteira de uma pessoa sem a assinatura dela.
- [ ] A pessoa não paga taxa de rede nem precisa ter CELO para comprar, presentear, revender ou entrar.

## Out of Scope

| Feature | Reason |
| --- | --- |
| Pix real, repasse e taxas do Transfer | O dinheiro não passa pelo contrato (AD-012); fica na API |
| BRLA ou qualquer moeda | Etapa posterior (AD-012) |
| Retirada de brindes, moedinhas e bar | Ficam na API: precisam de resposta imediata e são dados da pessoa |
| Foto autografada e figurinha | Contratos separados, com outras regras |
| Telas de compra e revenda, API e QR code da portaria | Cada uma terá a sua spec |
| Meia-entrada e ingresso nominal | Dado pessoal; o controle fica só na API |
| Rede principal da Celo | Exige auditoria e ok explícito |

---

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Rede e pagamento | Celo; Pix nas duas pontas | AD-011 e AD-012 | y |
| Quem paga a taxa da rede | O Transfer envia todas as transações do ingresso | A pessoa não precisa saber que há blockchain (AD-013) | y |
| Preço máximo da revenda | O valor do lote | Combate o cambista | y |
| Lembrança | Depois do evento, o dono transfere livremente, para qualquer carteira | O controle só faz sentido enquanto o ingresso dá entrada | y |
| Ingresso não usado | Também vira lembrança no fim, sem a marca de presença | Continua sendo da pessoa | y |
| Cancelamento | O ingresso é marcado como cancelado e fica na carteira, sem ser apagado | Preserva o histórico e o Transfer não mexe no que é da pessoa | y |
| Contrato único | Um contrato atende todos os eventos | Publicar um por evento custa mais e complica a carteira | y |
| Correção de erro | O contrato não pode ser alterado; se houver falha, pausa e publica outro | Alterar o contrato permitiria mudar as regras de quem já comprou | y |
| Celular perdido | O Transfer cancela o ingresso e emite outro, em um lote de reposição | Ninguém consegue mover o ingresso sem a chave da pessoa | y |
| Dados públicos | O contrato guarda só nome do evento, lote, número, preço, datas e estado | Tudo na rede é público e permanente | y |
| Pedido de emissão | Código aleatório, sem relação com o Pix ou o CPF | Impede ligar a carteira à pessoa pelo pagamento | y |
| Ferramentas | Solidity, OpenZeppelin 5, Hardhat 3 e viem, em `libs/contracts` | Seguem o TypeScript e o viem que o projeto já usa | y |

**Open questions:** none.

**Confiança que ainda existe:** como o Pix acontece fora da rede, o contrato não sabe se ele foi pago. O Transfer poderia
entregar um ingresso anunciado sem repassar o dinheiro. O contrato limita isso ao que o vendedor assinou, e a API precisa
manter o registro de cada pagamento.

---

## Estados do ingresso

| Estado | Entra no evento | Pode presentear ou anunciar | Transferência livre |
| --- | --- | --- | --- |
| Ativo | sim | sim | não |
| Anunciado | não | não | não |
| Usado | não | não | não |
| Lembrança | não | não | sim |
| Cancelado | não | não | não |

Ativo, Anunciado e Usado viram Lembrança no horário de fim do evento. Cancelado é definitivo.

## Quem pode o quê

| Papel | Pode |
| --- | --- |
| Administrador | Definir os outros papéis, pausar e retomar |
| Operador (API) | Criar evento e lote, emitir, cancelar, enviar presente e revenda assinados pelo dono |
| Portaria (API) | Marcar a entrada |
| Dono | Assinar presente e anúncio; transferir a lembrança |

---

## User Stories

### P1: Emitir ingressos por lote ⭐ MVP

**User Story**: As a comprador, I want receber o ingresso na minha carteira so that eu tenha a prova de que ele é meu.

**Why P1**: Sem emissão não há ingresso.

**Acceptance Criteria**:

1. WHEN o operador cria um evento com horário de fim no futuro THEN o contrato SHALL registrar o evento com um código próprio. (TKT-01)
2. WHEN o operador cria um lote com quantidade e preço em centavos THEN o contrato SHALL registrar o lote com esses valores. (TKT-02)
3. The contrato SHALL manter a quantidade e o preço do lote iguais aos da criação. (TKT-03)
4. WHEN o operador emite um ingresso para uma carteira THEN o contrato SHALL entregar a ela um ingresso Ativo com o próximo número do lote, começando em 1. (TKT-04)
5. IF o lote já emitiu toda a sua quantidade THEN o contrato SHALL recusar a emissão. (TKT-05)
6. IF o código do pedido já foi usado em outra emissão THEN o contrato SHALL recusar a emissão. (TKT-06)
7. IF o evento terminou ou foi cancelado THEN o contrato SHALL recusar a emissão. (TKT-07)
8. WHEN alguém consulta os metadados de um ingresso THEN o contrato SHALL devolver evento, lote, número, quantidade do lote e estado. (TKT-08)

**Independent Test**: criar um lote de 2, emitir os dois e ver a terceira emissão ser recusada.

---

### P1: Presentear só pelo Transfer ⭐ MVP

**User Story**: As a dono, I want passar o ingresso a um amigo sem pagar taxa so that ele possa ir no meu lugar.

**Why P1**: É a regra que impede venda paralela e furto pelo próprio sistema.

**Acceptance Criteria**:

1. WHEN o operador envia um presente assinado pelo dono THEN o contrato SHALL transferir o ingresso Ativo à carteira indicada na assinatura. (TKT-09)
2. IF a assinatura não é do dono atual THEN o contrato SHALL recusar o presente. (TKT-10)
3. IF a assinatura já foi usada THEN o contrato SHALL recusar o presente. (TKT-11)
4. IF a assinatura passou do prazo THEN o contrato SHALL recusar o presente. (TKT-12)
5. IF alguém tenta a transferência padrão de NFT antes do fim do evento THEN o contrato SHALL recusar a transferência. (TKT-13)
6. IF quem envia o presente não é o operador THEN o contrato SHALL recusar o presente. (TKT-14)

**Independent Test**: presentear com assinatura válida e ver as tentativas sem assinatura, repetida e vencida falharem.

---

### P1: Revender com reserva ⭐ MVP

**User Story**: As a dono, I want revender o ingresso com segurança so that eu recupere o valor e o comprador receba um ingresso verdadeiro.

**Why P1**: Revenda segura é um dos problemas centrais do produto.

**Acceptance Criteria**:

1. WHEN o operador envia um anúncio assinado pelo dono, com preço e prazo THEN o contrato SHALL mudar o ingresso de Ativo para Anunciado. (TKT-15)
2. IF o preço do anúncio é maior que o preço do lote THEN o contrato SHALL recusar o anúncio. (TKT-16)
3. IF o prazo do anúncio passa do fim do evento THEN o contrato SHALL recusar o anúncio. (TKT-17)
4. WHEN o operador confirma a venda dentro do prazo THEN o contrato SHALL transferir o ingresso ao comprador como Ativo. (TKT-18)
5. WHEN a venda é confirmada THEN o contrato SHALL registrar um evento com ingresso, vendedor, comprador e preço. (TKT-19)
6. IF o prazo do anúncio venceu THEN o contrato SHALL recusar a venda. (TKT-20)
7. WHEN o prazo do anúncio vence sem venda THEN o contrato SHALL tratar o ingresso como Ativo, sem exigir outra transação. (TKT-21)
8. WHEN o operador retira o anúncio THEN o contrato SHALL devolver o ingresso ao estado Ativo na mesma carteira. (TKT-22)
9. IF a assinatura do anúncio é inválida, repetida ou vencida THEN o contrato SHALL recusar o anúncio. (TKT-23)

**Independent Test**: anunciar, confirmar o Pix simulado e ver o ingresso mudar de carteira; repetir com o prazo vencido.

---

### P1: Entrar no evento e guardar a lembrança ⭐ MVP

**User Story**: As a participante, I want que o ingresso valha uma única entrada e depois vire lembrança so that ninguém entre com ele de novo e eu o guarde.

**Why P1**: É a função principal do ingresso.

**Acceptance Criteria**:

1. WHEN a portaria marca a entrada de um ingresso Ativo THEN o contrato SHALL mudar o estado para Usado e gravar o horário. (TKT-24)
2. IF o ingresso não está Ativo THEN o contrato SHALL recusar a entrada. (TKT-25)
3. IF quem marca a entrada não tem o papel de portaria THEN o contrato SHALL recusar a entrada. (TKT-26)
4. WHEN chega o horário de fim do evento THEN o contrato SHALL tratar como Lembrança todo ingresso que não foi cancelado, sem exigir outra transação. (TKT-27)
5. WHILE o ingresso é Lembrança, WHEN o dono usa a transferência padrão de NFT the contrato SHALL transferi-lo. (TKT-28)
6. The contrato SHALL informar se uma Lembrança foi usada na entrada ou não. (TKT-29)

**Independent Test**: marcar a entrada, ver a segunda ser recusada, avançar o relógio de teste e transferir a lembrança.

---

### P1: Cancelar e remarcar ⭐ MVP

**User Story**: As a organizador, I want invalidar ingressos devolvidos e remarcar o evento so that só entre quem tem direito.

**Why P1**: Arrependimento, devolução e evento cancelado são exigências legais já registradas no produto.

**Acceptance Criteria**:

1. WHEN o operador cancela um ingresso Ativo ou Anunciado THEN o contrato SHALL mudar o estado para Cancelado e mantê-lo na mesma carteira. (TKT-30)
2. IF o ingresso já foi usado ou virou lembrança THEN o contrato SHALL recusar o cancelamento. (TKT-31)
3. WHEN o operador cancela um evento que não terminou THEN o contrato SHALL tratar como Cancelado todo ingresso dele que não foi usado. (TKT-32)
4. WHEN o operador muda o fim de um evento que não terminou para outro horário futuro THEN o contrato SHALL usar o novo horário. (TKT-33)
5. IF o evento já terminou ou foi cancelado THEN o contrato SHALL recusar a mudança de horário. (TKT-34)

**Independent Test**: cancelar um ingresso, tentar entrar com ele e ver a recusa; cancelar um evento com vários ingressos.

---

### P1: Proteger o contrato ⭐ MVP

**User Story**: As a dono, I want que nem o Transfer possa tirar meu ingresso so that ele seja meu de verdade.

**Why P1**: Uma chave vazada na API não pode virar roubo de ingressos.

**Acceptance Criteria**:

1. IF o operador, a portaria ou o administrador tenta mover um ingresso sem assinatura do dono THEN o contrato SHALL recusar a operação. (TKT-35)
2. IF uma carteira sem o papel exigido chama uma função restrita THEN o contrato SHALL recusar a chamada. (TKT-36)
3. WHILE o contrato está pausado the contrato SHALL recusar toda operação do operador e da portaria. (TKT-37)
4. WHILE o contrato está pausado the contrato SHALL permitir consultas e a transferência de lembranças. (TKT-38)
5. WHEN o administrador retira um papel de uma carteira THEN o contrato SHALL recusar as chamadas seguintes dela para esse papel. (TKT-39)
6. The contrato SHALL recusar o recebimento de CELO em chamadas comuns. (TKT-40)

**Independent Test**: chamar cada função com cada papel errado e confirmar a recusa.

---

### P2: Demonstração na rede de testes da Celo

**User Story**: As a Floyd, I want ver o ciclo completo na Celo Sepolia so that a gente confirme que funciona fora do computador.

**Why P2**: Os testes locais provam as regras; este passo prova a rede.

**Acceptance Criteria**:

1. WHEN o roteiro de demonstração roda na Celo Sepolia THEN o sistema SHALL emitir, revender, marcar a entrada e transferir a lembrança, mostrando o link de cada transação. (TKT-41)
2. IF a rede configurada não é a Celo Sepolia nem a rede local THEN o roteiro SHALL parar antes de enviar qualquer transação. (TKT-42)
3. WHEN o contrato é publicado THEN o sistema SHALL deixar o código-fonte verificado no Blockscout. (TKT-43)
4. The sistema SHALL ler a chave de teste de um cofre local cifrado, fora do repositório. (TKT-44)

**Independent Test**: abrir os links no Blockscout e conferir cada passo.

---

### P2: Ver o ingresso na carteira

**User Story**: As a comprador, I want ver o ingresso na carteira do Transfer so that eu saiba que o recebi.

**Why P2**: Fecha o caminho até a pessoa, mas depende do contrato pronto.

**Acceptance Criteria**:

1. WHEN a carteira abre na Celo Sepolia THEN a galeria SHALL mostrar os ingressos do endereço com nome do evento, lote e número. (TKT-45)
2. IF a consulta à rede falha THEN a galeria SHALL mostrar uma mensagem de falha, diferente da galeria vazia. (TKT-46)

**Independent Test**: emitir para o endereço da prévia web e abrir a galeria.

---

## Edge Cases

- IF o destino de uma emissão, presente ou venda é o endereço zero THEN o contrato SHALL recusar a operação. (TKT-47)
- IF o comprador da revenda é o próprio vendedor THEN o contrato SHALL recusar a venda. (TKT-48)
- IF o lote é criado com quantidade zero THEN o contrato SHALL recusar a criação. (TKT-49)
- WHEN o preço do lote é zero THEN o contrato SHALL aceitar a criação, para ingressos de cortesia. (TKT-50)
- WHEN duas transações disputam o mesmo ingresso THEN o contrato SHALL aceitar só a primeira incluída na rede. (TKT-51)
- WHEN um ingresso muda de carteira THEN o contrato SHALL invalidar as assinaturas do dono anterior. (TKT-52)

## Dimensões implícitas

| Dimensão | Onde |
| --- | --- |
| Validação e limites | TKT-05, 16, 17, 47 a 50 |
| Falha parcial | N/A because cada transação acontece inteira ou é desfeita pela rede |
| Repetição | TKT-06, 11, 23 |
| Permissões | TKT-14, 26, 35, 36, 39; limite de chamadas é N/A because só a API envia transações |
| Concorrência | TKT-51 |
| Ciclo de vida | TKT-21, 27, 33 |
| Observabilidade | TKT-19; toda mudança de estado também emite evento, a detalhar no design |
| Falha externa | TKT-46; o contrato não depende de nenhum outro |
| Transição de estado | Tabela de estados; TKT-25, 31, 34 |

---

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
| --- | --- | --- | --- |
| TKT-01 | P1: Emitir | Execute | Verified |
| TKT-02 | P1: Emitir | Execute | Verified |
| TKT-03 | P1: Emitir | Execute | Verified |
| TKT-04 | P1: Emitir | Execute | Verified |
| TKT-05 | P1: Emitir | Execute | Verified |
| TKT-06 | P1: Emitir | Execute | Verified |
| TKT-07 | P1: Emitir | Execute | Verified |
| TKT-08 | P1: Emitir | Execute | Verified |
| TKT-09 | P1: Presentear | Execute | Verified |
| TKT-10 | P1: Presentear | Execute | Verified |
| TKT-11 | P1: Presentear | Execute | Verified |
| TKT-12 | P1: Presentear | Execute | Verified |
| TKT-13 | P1: Presentear | Execute | Verified |
| TKT-14 | P1: Presentear | Execute | Verified |
| TKT-15 | P1: Revender | Execute | Verified |
| TKT-16 | P1: Revender | Execute | Verified |
| TKT-17 | P1: Revender | Execute | Verified |
| TKT-18 | P1: Revender | Execute | Verified |
| TKT-19 | P1: Revender | Execute | Verified |
| TKT-20 | P1: Revender | Execute | Verified |
| TKT-21 | P1: Revender | Execute | Verified |
| TKT-22 | P1: Revender | Execute | Verified |
| TKT-23 | P1: Revender | Execute | Verified |
| TKT-24 | P1: Entrar | Execute | Verified |
| TKT-25 | P1: Entrar | Execute | Verified |
| TKT-26 | P1: Entrar | Execute | Verified |
| TKT-27 | P1: Entrar | Execute | Verified |
| TKT-28 | P1: Entrar | Execute | Verified |
| TKT-29 | P1: Entrar | Execute | Verified |
| TKT-30 | P1: Cancelar | Execute | Verified |
| TKT-31 | P1: Cancelar | Execute | Verified |
| TKT-32 | P1: Cancelar | Execute | Verified |
| TKT-33 | P1: Cancelar | Execute | Verified |
| TKT-34 | P1: Cancelar | Execute | Verified |
| TKT-35 | P1: Proteger | Execute | Verified |
| TKT-36 | P1: Proteger | Execute | Verified |
| TKT-37 | P1: Proteger | Execute | Verified |
| TKT-38 | P1: Proteger | Execute | Verified |
| TKT-39 | P1: Proteger | Execute | Verified |
| TKT-40 | P1: Proteger | Execute | Verified |
| TKT-41 | P2: Demonstração | Execute | Verified |
| TKT-42 | P2: Demonstração | Execute | Verified |
| TKT-43 | P2: Demonstração | Execute | Verified |
| TKT-44 | P2: Demonstração | Execute | Verified |
| TKT-45 | P2: Carteira | Execute | Verified |
| TKT-46 | P2: Carteira | Execute | Verified |
| TKT-47 | Edge cases | Execute | Verified |
| TKT-48 | Edge cases | Execute | Verified |
| TKT-49 | Edge cases | Execute | Verified |
| TKT-50 | Edge cases | Execute | Verified |
| TKT-51 | Edge cases | Execute | Verified |
| TKT-52 | Edge cases | Execute | Verified |

**Coverage:** 52 total. Todos verificados

---

## Success Criteria

- [ ] Todos os requisitos do contrato têm teste automático, incluindo testes com valores aleatórios para emissão, assinatura e estados.
- [x] O ciclo completo roda na Celo Sepolia e pode ser conferido por link.
- [ ] O custo de cada operação na Celo fica medido e registrado em `docs/blockchain.md`.
- [ ] Nenhuma chave aparece no Git, no terminal ou em log.
