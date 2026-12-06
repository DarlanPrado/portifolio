# Portfólio — Darlan Prado

Site pessoal em **Nuxt 4**, **Nuxt UI 4** e **TypeScript**, com **@nuxtjs/i18n** (`prefix_except_default`, locale padrão `br`, inglês em `/us`). Traduções locais via blocos `<i18n>` nos SFCs.

**Produção:** https://darlanprado.vercel.app

## Stack

- Nuxt 4, Vue 3, TypeScript, Tailwind 4 (`@nuxt/ui`)
- i18n (`br` / `us`), `@nuxt/image`, `nuxt-libras`
- SEO: `@nuxtjs/sitemap`, `@nuxtjs/robots`
- Observabilidade (opcional): Sentry (`NUXT_PUBLIC_SENTRY_DSN`), Vercel Web Analytics e Speed Insights (ativos em `preview`/`production` na Vercel)

## Desenvolvimento

```bash
pnpm install
pnpm dev
```

## Scripts

| Script | Descrição |
|--------|-----------|
| `pnpm dev` | Servidor de desenvolvimento |
| `pnpm build` | Build de produção (Nitro) |
| `pnpm preview` | Preview do build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | `vue-tsc` via Nuxt |

## Esteira de deploy (GitHub + Vercel)

1. **Pull request** → preview automático da Vercel.
2. **Merge na `main`** → deploy de **desenvolvimento** (preview estável da `main`; alias manual `dev-darlanprado.vercel.app`).
3. **Release** com tag `vX.Y.Z` (Release Please na `main`) → workflow `promote-production.yml` avança a branch **`production`** para o commit da tag → produção (após definir `production` como Production Branch na Vercel).

A branch `production` deve existir antes do primeiro promote (criar uma vez a partir do commit `0b4ef38`). A tag legada `1.2.0` não usa prefixo `v`; releases novas seguem `v1.3.0`, `v1.4.0`, etc.

**CI (`.github/workflows/ci.yml`):** em PR e push na `main` — `pnpm install`, `lint`, `typecheck`, `build`; título do PR validado com Conventional Commits (`action-semantic-pull-request`).

## Variáveis de ambiente (Vercel / local)

| Variável | Uso |
|----------|-----|
| `VERCEL_ENV` | `production` / `preview` / `development` — analytics, Sentry environment |
| `VERCEL_GIT_COMMIT_SHA` | Commit exposto em `/version` |
| `NUXT_PUBLIC_SENTRY_DSN` | Ativa Sentry quando definido |
| `SENTRY_AUTH_TOKEN` | Upload de source maps no build (opcional) |

Endpoint de metadados: `GET /version` → `{ version, commit, env, builtAt }` (sem exibir no rodapé).

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:`, `ci:`, `docs:`, …). O título do PR é validado no CI.