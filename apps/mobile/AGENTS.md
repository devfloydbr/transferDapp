# Transfer (app de eventos): guia para agentes

App Expo 57 / React Native com Expo Router e NativeWind. Projeto Nx `mobile`. As regras do `AGENTS.md` da raiz valem aqui.

**Estado:** só a casca, com as abas Eventos e Carteira vazias. Ainda não usa `@transfer/wallet` nem a API.
É o app único do público (AD-009): vai receber a carteira de `apps/wallet`, união ainda não feita. As abas Eventos,
Ingressos, Álbum, Mercado e Carteira são proposta (`docs/product.md`).

## Estrutura

- `src/app/`: telas; o nome do arquivo é a rota. `_layout.tsx` carrega fontes e abas.
- `src/EmptyScreen.tsx`: tela vazia usada pelas duas abas.
- `assets/background-login.png`: arte do app de 2021, sem uso. Não segue a marca atual.

## Comandos

- `pnpm mobile:dev`: Metro na porta 8083, só quando o usuário pedir.
- `pnpm nx run mobile:type-check` · `pnpm nx run mobile:export-android` (empacota sem abrir o Metro).
- Dependência nativa: `pnpm exec expo install <pacote>` dentro de `apps/mobile`, para casar com o SDK.

## Convenções

- Componente em `PascalCase.tsx`; hook `useX`; rota em minúsculas.
- Componentes vêm de `@transfer/ui-native`; cores e fontes, de `@transfer/tokens`. O `content` do `tailwind.config.js` precisa
  incluir `../../libs/ui-native/src`, senão as classes dos componentes somem sem erro.
- Texto para o público: "ingresso", "saldo em reais". Nunca "mint", "gas" ou "token".
- Ao integrar a carteira, siga `apps/wallet`: aleatoriedade segura instalada em `index.js` antes de tudo, e a guarda da
  chave por `SecretStore`.
