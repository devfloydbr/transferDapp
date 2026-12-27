# @transfer/ui-native: guia para agentes

Componentes do celular em React Native + NativeWind, sem regra de negócio, navegação ou acesso a dados. Projeto Nx
`ui-native`. As regras do `AGENTS.md` da raiz valem aqui.

## Comandos

- `pnpm nx run ui-native:type-check` · `pnpm nx run ui-native:build-storybook`.
- `pnpm ds:native`: Storybook na porta 6016, só quando o usuário pedir. Roda na web: não prova como fica no aparelho.
- Não há build: os apps consomem o TypeScript.

## Regras

- Componente novo: arquivo em `src/`, export em `src/index.ts` e `*.stories.tsx` ao lado.
- O app que usa a lib inclui `../../libs/ui-native/src/**/*.{ts,tsx}` no `content` do Tailwind, senão as classes somem sem erro.
- Escreva a classe inteira (`bg-forest`), nunca montada (`bg-${cor}`): o Tailwind não a encontra.
- Cada peso da Google Sans é uma família: use `font-sans`, `font-medium` ou `font-display`, nunca `font-bold`.
- `@transfer/ui-native/fonts` fica fora do `index.ts`: é para o `useFonts` do app.
- Biblioteca nativa entra em `peerDependencies`, na mesma versão dos apps, e precisa ser instalada neles.
- Animação: Reanimated com `timing()` de `src/motion.ts`, que já respeita "reduzir movimento". Não force `ReduceMotion.Never`.
- `StickerCard` recebe `pasting` só no momento de colar; `Logo` recebe `animated` só na abertura do app.
- Toque de no mínimo 44 pontos, com `accessibilityRole` e rótulo. Texto que vem de fora chega por prop, em PT-BR.
