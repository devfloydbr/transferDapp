# Transfer (app de eventos): guia para agentes

App Expo 57 / React Native com Expo Router e NativeWind. Projeto Nx `mobile`. As regras do `AGENTS.md` da raiz valem aqui.

**Estado:** só a casca, com as abas Eventos e Carteira vazias. Ainda não usa `@transfer/wallet` nem a API.

## Estrutura

- `src/app/`: telas; o nome do arquivo é a rota. `_layout.tsx` carrega fontes e abas.
- `src/EmptyScreen.tsx`: tela vazia usada pelas duas abas.
- `assets/background-login.png`: arte do app de 2021, ainda sem uso.

## Comandos

- `pnpm mobile:dev`: Metro na porta 8083, só quando o usuário pedir.
- `pnpm nx run mobile:type-check` · `pnpm nx run mobile:export-android` (empacota sem abrir o Metro).
- Dependência nativa: `pnpm exec expo install <pacote>` dentro de `apps/mobile`, para casar com o SDK.

## Convenções

- Componente em `PascalCase.tsx`; hook `useX`; rota em minúsculas. Cores e fontes só do `@transfer/theme`.
- Texto para o público: "ingresso", "saldo em reais". Nunca "mint", "gas" ou "token".
- Ao integrar a carteira, siga `apps/wallet`: aleatoriedade segura instalada em `index.js` antes de tudo, e a guarda da
  chave por `SecretStore`.
