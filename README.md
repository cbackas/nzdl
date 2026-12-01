# nzdl

A simple MEGA downloader: paste a public MEGA link, and it downloads the files to the
server using [MEGAcmd](https://github.com/meganz/MEGAcmd). Built to replace pyload's
broken MEGA support.

Stack: Bun + Hono + HTMX + server-rendered TSX, Kysely over `bun:sqlite`, Zod, Tailwind v4
(mirrors the `hoard` app).

## Development

```sh
bun install      # also copies htmx.min.js into public/vendor (postinstall)
bun run dev      # Tailwind watch + server with live reload, on http://localhost:3939
```

Other scripts: `bun run build` (minify CSS), `bun run start` (production), `bun run check` (typecheck).

## Configuration

All env vars are optional; see `.env.example`.

| Var       | Default           | Description                      |
| --------- | ----------------- | -------------------------------- |
| `PORT`    | `3939`            | Web server port.                 |
| `DB_PATH` | `./data/nzdl.db`  | SQLite database file.            |
