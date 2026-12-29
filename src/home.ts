// The page at `/`. Make it yours, or delete it if your API needs no page.
export const home = /* html */ `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your Celsian API</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23c63f12'/%3E%3Cpath d='M44 23a15 15 0 1 0 0 18' fill='none' stroke='white' stroke-width='7' stroke-linecap='round'/%3E%3C/svg%3E">
<style>
:root {
  color-scheme: light;
  --ink: #101010;
  --muted: #5a514d;
  --line: #d4d4d4;
  --wash: #fdeee7;
  --orange: #c63f12;
  color: var(--ink);
  background: #fff;
  font: 18px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  -webkit-text-size-adjust: 100%;
}

* { box-sizing: border-box; }
body, h1, h2, p, pre { margin: 0; }
a { color: inherit; text-decoration: none; }
a:hover { text-decoration: underline; text-underline-offset: .2em; }
code, pre { font: .82em/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; overflow-wrap: anywhere; }
:focus-visible { outline: 3px solid var(--orange); outline-offset: 3px; }

body { max-width: 1240px; margin: 0 auto; padding: 0 clamp(24px, 4vw, 48px); }
header { display: flex; align-items: center; justify-content: space-between; padding: 22px 0; border-bottom: 1px solid var(--line); }
.wordmark { font-size: 28px; font-weight: 750; letter-spacing: -.04em; }
nav { display: flex; gap: 28px; }
nav a { padding: 10px 0; }
main { padding: clamp(48px, 7vw, 88px) 0; }
footer { padding-bottom: 32px; color: var(--muted); font-size: 16px; }

h1 { font-size: clamp(42px, 7.4vw, 92px); line-height: 1; letter-spacing: -.045em; font-weight: 750; text-wrap: balance; }
h2 { font-size: 26px; line-height: 1.25; letter-spacing: -.025em; font-weight: 650; }
.lead { max-width: 40em; margin-top: 24px; color: var(--muted); font-size: clamp(18px, 1.7vw, 21px); }

/* The route you pick takes the colour of the answer next to it. */
.panel { display: grid; grid-template-columns: 1fr 1fr; min-height: 400px; margin-top: clamp(36px, 5vw, 56px); border-radius: 14px; overflow: hidden; background: var(--wash); }
.routes { display: flex; flex-direction: column; }
.routes button { flex: 1; display: flex; align-items: center; min-height: 76px; padding: 0 clamp(24px, 3vw, 40px); border: 0; color: inherit; background: none; font: inherit; text-align: left; cursor: pointer; }
.routes button:hover { background: #f9dccf; }
.routes button[aria-pressed="true"] { color: #fff; background: var(--orange); }
.routes button:focus-visible { outline-offset: -6px; }
.routes button[aria-pressed="true"]:focus-visible { outline-color: #fff; }
.routes code { flex: none; width: 4em; }
.routes strong { font-size: clamp(26px, 3.2vw, 40px); line-height: 1.1; letter-spacing: -.035em; font-weight: 700; }
.answer { display: flex; flex-direction: column; justify-content: space-between; gap: 24px; padding: clamp(24px, 3vw, 40px); color: #fff; background: var(--orange); }
.answer pre { font-size: clamp(16px, 2.1vw, 27px); white-space: pre-wrap; }

.next { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(24px, 5vw, 56px); margin-top: clamp(40px, 5vw, 56px); }
.next section { padding-top: 24px; border-top: 1px solid var(--line); }
.next p { margin-top: 6px; color: var(--muted); }
.next a { color: var(--orange); }
.next code { color: var(--ink); }

@media (max-width: 720px) {
  .panel, .next { grid-template-columns: 1fr; }
  .answer { min-height: 300px; }
}
</style>
</head>
<body>
<header>
  <a class="wordmark" href="/">celsian.</a>
  <nav aria-label="Resources">
    <a href="https://github.com/CelsianJs/celsian/tree/main/docs">Docs</a>
    <a href="https://github.com/CelsianJs/celsian">GitHub</a>
  </nav>
</header>
<main>
  <h1>Answer every request.</h1>
  <p class="lead">This API has three routes to start from. Pick one and see what comes back.</p>

  <div class="panel">
    <div class="routes" role="group" aria-label="Routes">
      <button type="button" data-method="GET" data-path="/hello/Ada"><code>GET</code><strong>/hello/Ada</strong></button>
      <button type="button" data-method="POST" data-path="/echo" data-body='{"name":"Ada"}'><code>POST</code><strong>/echo</strong></button>
      <button type="button" data-method="GET" data-path="/health"><code>GET</code><strong>/health</strong></button>
    </div>
    <div class="answer">
      <code id="status">Asking…</code>
      <pre id="body" aria-live="polite"></pre>
      <code>src/app.ts</code>
    </div>
  </div>

  <div class="next">
    <section>
      <h2>Add a route</h2>
      <p>Put <code>app.get('/time', () => ({ now: new Date() }))</code> in <code>src/app.ts</code> and open <code>/time</code>.</p>
    </section>
    <section>
      <h2><a href="https://github.com/CelsianJs/celsian/tree/main/docs">Read the docs</a></h2>
      <p>Validation, hooks, plugins and errors.</p>
    </section>
  </div>
</main>
<footer>Built with Celsian.</footer>
<script type="module">
const routes = document.querySelectorAll('.routes button');
const show = (id, text) => { document.getElementById(id).textContent = text; };

async function ask(route) {
  for (const other of routes) other.ariaPressed = String(other === route);
  const { method, path, body } = route.dataset;
  const start = performance.now();
  const response = await fetch(path, { method, body, headers: { 'content-type': 'application/json' } });
  const answer = await response.json();
  if (route.ariaPressed !== 'true') return; // another route was picked meanwhile
  show('status', response.status + ' in ' + Math.round(performance.now() - start) + ' ms');
  show('body', JSON.stringify(answer, null, 2));
}

for (const route of routes) {
  route.onclick = () => ask(route).catch(() => show('status', 'No answer. Is the API running?'));
}
routes[0].click();
</script>
</body>
</html>`;
