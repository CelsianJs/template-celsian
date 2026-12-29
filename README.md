# My Celsian API

A small HTTP API built with [Celsian](https://github.com/CelsianJs/celsian): three routes to
start from, and a page that calls them.

## Run it

You need Node.js 22 or newer.

```sh
npm install
npm run dev
```

Open the address it prints. The API restarts when you save a file.

| Request | Answer |
| --- | --- |
| `GET /` | The page, from `src/home.ts` |
| `GET /hello/Ada` | `{"message":"Hello, Ada!"}` |
| `POST /echo` | The JSON you send |
| `GET /health` | `{"status":"ok"}` |

The routes are in `src/app.ts`. Start there.

`npm run typecheck` checks the types. `npm test` builds the API and tests every route.

## Deploy it on Vura

**You made this app with New project on [app.vura.io](https://app.vura.io).** It is connected
to Vura already. A push to `main` goes live, and a push to any other branch gets its own
preview address.

**You copied it yourself.** Deploy from your computer, with a token from
[your settings](https://app.vura.io/settings#tokens):

```sh
npx vura-platform@latest login
npx vura-platform@latest deploy --team your-team   # a preview
npx vura-platform@latest deploy --prod             # live
```

The API runs as one function that starts when it is called. Keep data in a database, not in
memory or in files.

## Learn more

- [Quick start](https://github.com/CelsianJs/celsian/blob/main/docs/quickstart.md): checking input, sign-in, tests
- [All guides](https://github.com/CelsianJs/celsian/tree/main/docs): hooks, plugins, errors, databases
- [Vura](https://vura.io), when you want pages and API routes in the same project
