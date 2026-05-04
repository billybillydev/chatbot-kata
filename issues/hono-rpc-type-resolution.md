# honoClientRPC doesn't export properly typed API routes

## Problem

`honoClientRPC` returns a generic type instead of the specific route types:

```ts
honoClientRPC(url: string, options?: ClientRequestOptions | undefined): {
    [x: string]: ClientRequest<string, string, {
        [Method: `$${Lowercase<string>}`]: Endpoint;
    }>;
}
```

Expected: fully typed routes like `api.messages.$get`, `api["keyword-responses"].$post`, etc.

## Root Cause

The `$/*` path alias is defined only in `apps/api/tsconfig.json`:

```json
"paths": {
  "$/*": ["src/*"]
}
```

When `hono-rpc` builds with tsup (`dts: true`), TypeScript follows the type chain:

1. `packages/hono-rpc/src/index.ts` imports `ApiRoutes` from `@chatbot-kata/api/types`
2. `apps/api/src/types.ts` re-exports from `$/controllers`
3. `apps/api/src/controllers/index.ts` imports from `$/config`, `$/controllers/message/...`, etc.

TypeScript resolves all these files using the **consuming project's** tsconfig (`hono-rpc/tsconfig.json`), which has no `$/*` path mapping. The `$/...` imports can't be resolved, so `ApiRoutes` degrades to a generic type.

## Fix

Add `baseUrl` and `$/*` paths to `packages/hono-rpc/tsconfig.json`:

```json
"baseUrl": ".",
"paths": {
  "$/*": ["../../apps/api/src/*"]
}
```

Then rebuild:

```sh
cd packages/hono-rpc && bun run build
```

This allows tsup to generate properly typed `.d.ts` declarations in `dist/`, which downstream consumers (e.g. `apps/web`) use for full route-level type safety.
