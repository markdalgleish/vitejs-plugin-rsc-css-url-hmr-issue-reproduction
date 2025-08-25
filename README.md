## CSS `?url` HMR issue reproduction for @vitejs/plugin-rsc

Reproduction steps:

1. `pnpm install`
2. `pnpm dev`
3. Open http://localhost:5173 in the browser
4. Edit `src/test-server.css` and `src/test-client.css`

Changes should be reflected in the browser immediately, but instead require a full page reload.
