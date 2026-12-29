# Working on this app

A [Celsian](https://github.com/CelsianJs/celsian) 0.8 API on web standard `Request` and
`Response`. It runs on Node.js here and as one function on Vura.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | The API with restart on save, on http://127.0.0.1:3000 |
| `npm run typecheck` | Type errors, without a build |
| `npm test` | Builds the API, then runs `test/` on the result |
| `npm run build` | Writes `dist/` |

## Rules that are easy to get wrong

- Vura looks for `export const app` in `src/app.ts`. Keep it there, and call `serve()` only in
  `src/index.ts`.
- A handler gets `(req, reply)`: `req.params.id`, `req.query.page`, `req.parsedBody`. A plain
  object it returns goes out as JSON.
- For an error, `throw new HttpError(404, 'No such order')`, imported from `celsian`. Any other
  error is a 500 that hides the details.
- Relative imports end in `.js`, also for `.ts` files.
- Other websites cannot call this API from the browser until you allow them:
  `app.register(cors({ origin: 'https://example.com' }))`.
- Keep nothing in memory or on disk between requests: a function starts and stops with the
  traffic.
- Leave out WebSockets (`app.ws`) and `createSSEHub()`: both need a server that stays on, and
  this app has none.
- Tests call the app without a network: `await app.inject({ method: 'GET', url: '/health' })`.
