# Tarn

Marketing site for Tarn, an AI go-to-market tool. Next.js (App Router), Tailwind v4, shadcn/ui, Zustand, Motion.

```bash
pnpm dev          # http://localhost:3000
pnpm check        # lint (zero warnings) + typecheck
pnpm build
```

## Layout

- `src/lib/site.ts` — product name, email, nav (with dropdown columns and promo tiles) and footer links. Rename the product here only.
- `src/content/` — copy and data for the pages (pricing, issues, changelog, team, customers).
- `src/lib/dither/` — procedural fields and the Bayer threshold used by every graphic.
- `src/components/dither.tsx` — canvas renderer; `summits.tsx` plants labels on the hero peaks.
- `src/store/` — Zustand: `nav` (menus) and `leads` (newsletter and demo forms).
- `src/app/api/leads` — form endpoint. Validates the email only; wire up storage before launch.
- `src/components/ui/` — shadcn primitives (excluded from lint and format).

## Quality gates (Lefthook)

- **pre-commit**: Prettier and ESLint fix staged files, then `tsc --noEmit`.
- **commit-msg**: conventional commits, e.g. `feat(hero): add summit labels`.
- **pre-push**: lint with zero warnings, then a production build.

Lint rules are moderately strict: no `any`, type-only imports, sorted imports, files under 220 lines,
functions under 90, complexity 12.
