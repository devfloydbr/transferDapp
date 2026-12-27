# Desenvolvimento

## Preparar

Você precisa do Node 24 (`nvm use`) e do pnpm 10. Para gerar o app Android, também do Android SDK e do Java 17.

```bash
pnpm install
```

## Rodar

```bash
pnpm api:dev      # http://localhost:3340/health
pnpm mobile:dev   # Transfer, Metro na 8083
pnpm wallet:dev   # Transfer Wallet, Metro na 8084
```

Copie `apps/api/.env.example` só se precisar mudar algo. A API ainda não lê arquivo `.env`: passe `PORT` no comando.

## Abrir no celular Android

Ative a depuração USB, conecte o aparelho e confira com `adb devices`. Na pasta do app:

```bash
pnpm exec expo run:android
```

O primeiro build é pesado e **ainda não foi feito neste projeto**. Feche o que puder antes. As pastas `android/` e `ios/` são
geradas e não vão para o Git.

## Checar

```bash
pnpm type-check
pnpm test
pnpm build
pnpm format:check
pnpm nx run wallet-app:export-android   # empacota sem abrir o Metro
```

Para um projeto só: `pnpm nx run <mobile|wallet-app|api|wallet>:<target>`.

## Trabalhar com agentes

- Abra o Claude Code ou o Codex na raiz do repositório. As skills são carregadas de `.claude/skills` e `.agents/skills`.
- Retomar: "leia o `.specs/STATE.md` e continue".
- Funcionalidade nova: skill `tlc-spec-driven`. Branch e commit: skill `gitflow`.
- Teste no aparelho: skills `agent-device`, `android-emulator` e `dogfood`, que pedem o `agent-device` instalado.

- MCPs do projeto: Figma e Chrome DevTools, em `.mcp.json`. O Claude Code pede aprovação na primeira vez, e o Figma pede
  login em `/mcp`.

## Git

Trabalho em `feat/`, `fix/`, `docs/`, `chore/` ou `refactor/`, a partir de `development`. As branches `dev`, `floyd` e `jason`
são do hackathon e ficam como histórico.
