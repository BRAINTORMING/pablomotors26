<!-- ABSTRACT:BEGIN -->
> [!IMPORTANT]
> This project is built with Abstract. Keep the branch in a working state, and avoid rewriting
> published git history (force pushing, or rebasing/amending/squashing commits that are already
> pushed).

## Rules

- **Generated files.** Do not edit a file whose header says it is automatically generated
  (for example `src/routeTree.gen.ts`).
- **Secrets.** Never put secret values in the repo or in browser code.
- **Logo.** The logo is the file `src/assets/abstract.svg`. Always show it with the `Logo`
  component (`src/components/Logo.tsx`): it turns the logo white in dark mode. Do not draw the
  logo in code and do not repeat an `<img>` for it.
- **Routes.** TanStack Start uses file-based routing: read `src/routes/README.md` before adding a page.
<!-- ABSTRACT:END -->
