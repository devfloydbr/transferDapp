# @transfer/design-system: guia para agentes

Componentes da web em Chakra UI 3, sem regra de negócio nem acesso a dados. Projeto Nx `design-system`. Ainda não há app que
os use: servirão ao painel de organizador, portaria e bar. As regras do `AGENTS.md` da raiz valem aqui.

## Comandos

- `pnpm nx run design-system:type-check` · `pnpm nx run design-system:build-storybook`.
- `pnpm ds:dev`: Storybook na porta 6017, só quando o usuário pedir. Os componentes do celular só aparecem nele se o
  `pnpm ds:native` também estiver aberto.
- Não há build: o app consome o TypeScript.

## Regras

- Componente novo: arquivo em `src/`, export em `src/index.ts` e `*.stories.tsx` ao lado.
- Use a API do Chakra **3**; exemplos da versão 2 (`extendTheme`, `isInvalid`, `colorScheme`) não funcionam.
- Cor é `transfer.<nome>` (`transfer.forest`), para não confundir com as do Chakra. O tema em `src/system.ts` é gerado de
  `@transfer/tokens`: valor novo entra lá, não aqui.
- O app é envolvido uma vez por `TransferProvider`, que traz tema, fonte e o respeito a "reduzir movimento". Fora dele, as
  animações ignoram essa preferência.
- Animação: `motion/react` com `timing()` de `src/motion.ts`, que converte os milissegundos dos tokens em segundos.
- Não remova o foco visível definido em `src/system.ts`.
