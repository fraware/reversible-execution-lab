# Supabase setup

The app uses Supabase for **authentication** and optionally for **debugging session** data when the corresponding tables exist in your project.

## Environment variables

Set in `.env` or `.env.local` (see [`.env.example`](../.env.example)):

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Project URL |
| `VITE_SUPABASE_ANON_KEY` | Anonymous key (safe for browser; still rotate per environment) |

These are validated at startup via [`src/lib/env.ts`](../src/lib/env.ts). Invalid or missing values produce a clear error pointing at `.env.example`.

## Client code

- Single client: [`src/integrations/supabase/client.ts`](../src/integrations/supabase/client.ts)
- Generated-style types: [`src/integrations/supabase/types.ts`](../src/integrations/supabase/types.ts) includes table shapes used by [`src/lib/debuggerService.ts`](../src/lib/debuggerService.ts).

## Tables expected by the app

The debugger service assumes tables (names must match) when features are used:

| Table | Purpose |
|-------|---------|
| `debugging_sessions` | Saved sessions (user, code, language, timestamps) |
| `checkpoints` | Checkpoint rows linked to a session |
| `execution_statistics` | Aggregated stats per session |

If a table is missing, the service typically logs or returns an error; some flows degrade gracefully in development.

## Row-level security (RLS)

**You should enable RLS** on all tables that store user-owned data.

Policies should ensure users can only read and write rows they own, for example:

- `debugging_sessions`: restrict by `user_id = auth.uid()` (or your session ownership model).
- `checkpoints`: restrict via join or `session_id` ownership tied to the parent session’s `user_id`.
- `execution_statistics`: restrict by `session_id` ownership.

Exact SQL depends on your schema. A short reminder migration lives at [`supabase/migrations/20260402000000_documentation.sql`](../supabase/migrations/20260402000000_documentation.sql).

## Migrations and type generation

1. Define or alter schema in the Supabase SQL editor or under `supabase/migrations/`.
2. After changes, regenerate types if you use the Supabase CLI:

   ```bash
   supabase gen types typescript --project-id <id> > src/integrations/supabase/types.ts
   ```

   Merge carefully with any hand-maintained extensions.

## Optional RPC

The codebase references an `execute_sql` RPC in types for legacy table-creation attempts. Prefer **migrations** and the dashboard for DDL instead of exposing raw SQL execution from the client in production.

## CI without real Supabase

GitHub Actions sets dummy `VITE_SUPABASE_*` values so `npm run build` and tests do not need project secrets. Those values are not valid for a real backend; they only satisfy the bundler and runtime checks needed for CI.
