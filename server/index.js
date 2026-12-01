import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const reservations = [];

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    club: 'VÉRTICE 08 · Pool Club Buenos Aires',
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/reservations', (req, res) => {
  const { tableId, tableName, date, timeSlot, guests, name, phone } = req.body ?? {};
  if (!tableId || !date || !timeSlot || !name || !phone) {
    return res.status(400).json({ ok: false, error: 'Faltan datos obligatorios.' });
  }

  const code = `V08-${Math.floor(1000 + Math.random() * 9000)}`;
  const entry = {
    code,
    tableId,
    tableName,
    date,
    timeSlot,
    guests: Number(guests) || 2,
    name,
    phone,
    createdAt: new Date().toISOString(),
  };

  reservations.push(entry);
  return res.status(201).json({ ok: true, code, reservation: entry });
});

if (process.env.NODE_ENV === 'production') {
  const distPath = path.resolve(__dirname, '../dist');
  app.use(express.static(distPath));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`VÉRTICE 08 API escuchando en http://localhost:${PORT}`);
});
