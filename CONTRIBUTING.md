# Contributing

1. Fork, then create a branch from `main`.
2. `npm ci`
3. Make your change.
4. Run `npx next typegen && npx tsc --noEmit && npm run build && STATIC_EXPORT=1 npm run build`.
5. Open a pull request with screenshots at 360px and 1440px, in both colour modes.

## House rules

- TypeScript strict mode.
- Source files (`.ts`, `.tsx`, `.css`, `.mjs`) carry no comments. The verifier fails the build if one appears.
- No inline components inside `page.tsx`.
- Portfolio content lives in `config/` and `content/`, never in components.
- No emoji. Use FontAwesome 6 or inline SVG.
- Animate only `transform` and `opacity`. No `backdrop-filter`.
