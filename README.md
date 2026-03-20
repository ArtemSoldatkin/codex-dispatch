# codex-dispatch

This repository now includes a SvelteKit frontend app in `ui/`.
It also includes an Express + TypeScript + Prisma API in `api/`.
Shared database assets live in `db/`.
The Prisma schema is in `db/schema.prisma` and migrations belong in `db/migrations/`.

## UI app

Run the frontend locally:

```sh
cd ui
npm run dev
```

Validate the frontend:

```sh
cd ui
npm run check
npm run lint
npm test
```

## API app

Run the API locally:

```sh
cd api
npm install
npm run prisma:push
npm run dev
```

Validate the API:

```sh
cd api
npm run build
npm test
```

## Docker Compose

The root `.env` contains the PostgreSQL, API, and UI protocol/domain/port settings used by Docker Compose.

Run the full stack:

```sh
docker compose up --build
```
