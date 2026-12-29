import { createApp } from 'celsian';
import { home } from './home.js';

export const app = createApp();

app.get('/', (_req, reply) => reply.html(home));

app.get('/hello/:name', (req, reply) => reply.json({ message: `Hello, ${req.params.name}!` }));

app.post('/echo', (req, reply) => reply.json({ youSent: req.parsedBody }));

app.get('/health', (_req, reply) => reply.json({ status: 'ok' }));
