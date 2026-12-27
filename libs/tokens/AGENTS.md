# @transfer/tokens: guia para agentes

Marca, cores, fontes, cantos e tempos de animação, usados pelo celular e pela web. Projeto Nx `tokens`. As regras do
`AGENTS.md` da raiz valem aqui.

## Comandos

- `pnpm nx run tokens:test`: contraste mínimo de 4,5 entre texto e fundo. Não há build nem type-check próprio.

## Regras

- ES modules, sem TypeScript. Não volte para CommonJS: o Vite do Storybook perde os valores. No `tailwind.config.js`, o
  preset é `require('@transfer/tokens/tailwind-preset').default`. Os tipos ficam em `index.d.ts`, **atualizado à mão**.
- Mudança aqui afeta os apps, `ui-native` e `design-system`: confira todos.
- Cor nova: `colors.js`, `ColorName` em `index.d.ts` e, se levar texto, o par em `contrast.test.js`. Prefira os nomes de função
  (`primary`, `title`, `danger`) aos da paleta (`sage`, `ink`).
- A paleta é decisão do Floyd: sálvia, castanho, café (`ink`), verde-mata, névoa e branco. Não acrescente cor de marca sem ok.
- A fonte é a Google Sans (licença OFL). Peso novo no celular: `fonts.js`, `index.d.ts`, `ui-native/src/fonts.ts` e o
  `global.css` do Storybook de lá.
- `motion.js`: duração em milissegundos; o Framer Motion usa segundos, e o `design-system` já converte.

## Marca

- A logo é um "T" de bilhete com o canhoto se soltando. As letras são desenho próprio em vetor: não troque por texto com fonte.
- `symbolSmall`, com o bilhete inteiro, é só para tamanho muito pequeno, como favicon.
- Os contornos estão em `brand.js` e repetidos em `assets/*.svg`: mude os dois juntos. Os PNGs de `assets/png`, `assets/store` e dos apps e a cor de fundo no
  `app.json` de cada app também não se atualizam sozinhos.
