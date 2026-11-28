// CVX-API-002 | Express starter (ESM)
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { z } from 'zod';

const app = express();
const origins = (process.env.CORS_ORIGINS ?? '').split(',').filter(Boolean);
app.disable('x-powered-by');
app.use(helmet());
app.use(cors({ origin: origins.length ? origins : false }));
app.use(express.json({ limit: '100kb' }));

const validate = (schema) => (req, res, next) => {
  const r = schema.safeParse(req.body);
  if (!r.success) return res.status(422).json({ error: { code: 'VALIDATION', issues: r.error.issues } });
  req.valid = r.data; next();
};

const items = [];
app.get('/healthz', (_req, res) => res.json({ status: 'ok' }));
app.get('/items', (_req, res) => res.json({ items }));
app.post('/items', validate(z.object({ name: z.string().trim().min(1).max(100) })), (req, res) => {
  const item = { id: items.length + 1, ...req.valid }; items.push(item); res.status(201).json(item);
});
app.use((req, res) => res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Not found' } }));
app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ error: { code: 'INTERNAL', message: 'Internal Server Error' } }); });

app.listen(process.env.PORT ?? 3000, () => console.log('listening'));
