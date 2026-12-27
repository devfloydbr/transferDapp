---
name: gitflow
description: Gitflow + commits do Transfer. Use ao criar branch, separar mudanças em commits atômicos Gitmoji + Conventional Commits, fechar uma branch (merge --no-ff em development), promover development → production ou fazer hotfix. Gatilhos: "commit", "commitar", "nova branch", "fechar feature", "merge", "hotfix", "release", "gitflow".
---

# Gitflow + commits — Transfer

Mesmo modelo do Airsoft Manager, adaptado: este repositório é **público** e ainda não tem CI nem deploy.

## Branches

| Branch | Papel | Sai de | Volta para |
|---|---|---|---|
| `production` | Versão publicada. Só passa a existir no primeiro release. | — | — |
| `development` | Integração | — | `production` via PR |
| `feat/` `fix/` `docs/` `chore/` `refactor/<nome>` | Trabalho | `development` | `development` |
| `hotfix/<nome>` | Bug urgente em produção | `production` | `production` **e** `development` |

- `dev`, `floyd` e `jason` são do hackathon de 2021: histórico, não usar como base nem destino, não apagar.
- Nomes em inglês, kebab-case. Spec usa o mesmo slug da pasta em `.specs/features/`.

## Regras fixas

- **Sem push, PR, merge em `production`, publicação em loja ou deploy de contrato sem ok explícito** para aquela ação.
- **Commits assinados com GPG**: falhou → pare e avise; nunca desligue a assinatura. Nunca `--no-verify`.
- **`git add <caminhos>` explícito**; nunca `-A` nem `.`. Nunca commitar mudança de outra sessão.
- Nunca force push em `development`/`production` nem reescrever histórico publicado sem ok explícito.

## Segurança: o repositório é público

Todo push é publicação imediata. Leia o `git diff --staged` inteiro antes de cada commit:

```bash
git diff --staged -U0 | grep -nEi 'private[_-]?key|mnemonic|seed|api[_-]?key|secret|token|passw|bearer |BEGIN [A-Z ]*PRIVATE KEY|0x[0-9a-f]{64}|://[^/ :]+:[^@ ]+@'
```

- Nunca entram: chave privada ou frase de recuperação (**nem de testnet**), chave de API, `.env`, keystore, dado
  pessoal, IP ou detalhe da infraestrutura do Floyd. `.env.example` leva só nomes de chave.
- `0x` + 64 hex também é hash de transação: confira cada ocorrência.
- Segredo publicado → rotacione na hora; reescrever histórico não desfaz o vazamento.
- Dependência nova: versão exata, lockfile commitado; confira nome e publisher antes de instalar.
  Pacote de crypto é alvo frequente de typosquatting e de ataque à cadeia de suprimentos.

## Fluxo

```bash
git switch development && git switch -c feat/<nome>      # começar
git status && git diff                                   # commitar
git add <caminhos> && git diff --staged
graphify-ollama finish                                   # fechar: grafo só aqui, se houver código
git switch development && git merge --no-ff feat/<nome> -m "merge: feat/<nome> into development"
git branch -d feat/<nome>
```

- Antes do merge: testes e type-check do que mudou passaram; feature com spec tem `validation.md` PASS.
- Release: PR `development → production` com o que sobe, contratos novos (rede e endereço) e passos manuais.
- Hotfix: depois de publicado, `git merge --no-ff origin/production` em `development`.

## Commits

- Em inglês, **1 intenção → 1 commit**: `:gitmoji: type(scope): summary` (imperativo, minúsculo, sem ponto final).
- `type`: `feat` `fix` `docs` `test` `refactor` `perf` `chore` `ci` `build` `style` `revert`.
- `scope`: `app`, `wallet`, `nft`, `events`, `payments`, `contracts`, `api`, `ui`, `specs`.
- Corpo, quando houver detalhe: por quê em 1–2 linhas, bullets e o stat staged.

Gitmoji comuns: `:sparkles:` feature · `:bug:` fix · `:ambulance:` hotfix · `:lock:` segurança · `:recycle:` refactor ·
`:white_check_mark:` testes · `:memo:` docs · `:lipstick:` UI · `:wrench:` config · `:arrow_up:` deps ·
`:heavy_plus_sign:`/`:heavy_minus_sign:` dep nova/removida · `:fire:` remover · `:truck:` mover · `:tada:` início.
