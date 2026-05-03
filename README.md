# Chatbot Kata

A fullstack keyword-based support chatbot built with hexagonal architecture.

## Tech Stack

- **Monorepo**: Bun workspaces
- **Backend**: Cloudflare Worker + Hono + Drizzle ORM + D1
- **Frontend**: React Router v7 + TailwindCSS
- **Business Logic**: TypeScript with hexagonal architecture (DDD)
- **Type-safe RPC**: Hono client

## Project Structure

```
├── apps/
│   ├── api/          # Cloudflare Worker API (Hono + D1)
│   └── web/          # React Router frontend
├── packages/
│   ├── business/     # Domain entities, use cases, ports (hexagonal)
│   ├── css/          # TailwindCSS design system preset
│   └── hono-rpc/     # Type-safe Hono RPC client
```

## Setup

### Prerequisites

- [Bun](https://bun.sh) >= 1.3
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/) (installed as devDependency)

### Install

```bash
bun install
```

### Database Setup (local)

```bash
# Run D1 migrations
bun run db:migrate:local

# Seed keyword-response data
bun run db:seed:local
```

### Run Tests

```bash
bun run test
```

### Development

Start both API and frontend:

```bash
bun run dev
```

Or individually:

```bash
bun run dev:api   # API on http://localhost:8787
bun run dev:web   # Frontend on http://localhost:5173
```

## Features

- Keyword-based message processing with predefined responses
- Persistent message history (D1 database)
- Real-time chat interface with loading states
- Error handling and message validation
- Dynamic keyword-response management via API
- Clean hexagonal architecture with testable business logic
