# Environment matrix

| Env | Purpose | App URL | Sanity | Supabase | Clerk | Notes |
|-----|---------|---------|--------|----------|-------|-------|
| local | Developer | `http://localhost:3000` | fixtures or dev dataset | stub or branch | optional | Defaults to fixtures/stubs |
| preview | PR previews | Vercel preview URL | staging dataset | staging project | staging keys | Set in Vercel Preview env |
| production | Public site | founder domain (deferred) | prod dataset | prod project | prod keys | Human deploy approval required |

See `.env.example` for the full variable contract.
