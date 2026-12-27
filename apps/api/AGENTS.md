# Transfer API: guia para agentes

NestJS 11, TypeScript, Jest com SWC. Projeto Nx `api`. As regras do `AGENTS.md` da raiz valem aqui.

**Estado:** só `GET /health`. Sem banco, sem autenticação e sem contexto de domínio.

## Estrutura

- `src/core/<contexto>/{domain,application,infra}`: regra de negócio. `domain` não importa Nest, ORM nem SDK de blockchain.
- `src/<contexto>/`: controllers, DTOs e módulo Nest.
- Base em `@synapseagency/shared-kernel` 0.2.0: `AggregateRoot`, `Entity`, `ValueObject`, `Uuid`, `Notification`,
  `DomainEventMediator`, `ApplicationService`, `InMemoryRepository`, `SearchParams`/`SearchResult`, erros de domínio, CPF,
  CNPJ. Confira os tipos do pacote antes de usar e não recrie o que já existe.

## Comandos

- `pnpm api:dev`: porta 3340 (`PORT` muda), só quando o usuário pedir.
- `pnpm nx run api:type-check` · `api:test` · `api:build`.

## Convenções

- Teste em `*.spec.ts` ao lado do código. Use case se testa com repositório em memória; rota, com a aplicação Nest no ar.
- Dinheiro em centavos ou na menor unidade do token, sempre inteiro.
- Variável nova entra em `.env.example` só com o nome ou um valor sem segredo.
- A API nunca recebe, gera ou guarda chave privada ou frase de recuperação de usuário.
