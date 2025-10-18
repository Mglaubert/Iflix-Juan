// server.js — IFLIX (Express + Postgres)
require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const DATABASE_URL = process.env.DATABASE_URL;

console.log('[BOOT] PORT =', PORT);
console.log('[BOOT] DATABASE_URL =', DATABASE_URL ? '(definida)' : '(NÃO definida!)');
if (!DATABASE_URL) {
  console.error('❌ Faltou DATABASE_URL no .env (ex: postgres://postgres:postgres@localhost:5432/iflix)');
  process.exit(1);
}

const pool = new Pool({ connectionString: DATABASE_URL });

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Healthcheck
app.get('/health', async (_req, res) => {
  try {
    const r = await pool.query('SELECT NOW() AS now');
    res.json({ ok: true, now: r.rows[0].now });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// CRUD
app.get('/api/filmes', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM filmes ORDER BY criado_em DESC');
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/filmes/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!id) return res.status(400).json({ error: 'id inválido' });
  try {
    const { rows } = await pool.query('SELECT * FROM filmes WHERE id=$1', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'não encontrado' });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/filmes', async (req, res) => {
  const { titulo, genero, ano, poster } = req.body || {};
  if (!titulo) return res.status(400).json({ error: 'titulo é obrigatório' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO filmes (titulo, genero, ano, poster) VALUES ($1,$2,$3,$4) RETURNING *',
      [titulo, genero || null, ano ? Number(ano) : null, poster || null]
    );
    res.status(201).json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/filmes/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!id) return res.status(400).json({ error: 'id inválido' });
  const { titulo, genero, ano, poster } = req.body || {};
  try {
    const { rows } = await pool.query(
      `UPDATE filmes SET
        titulo = COALESCE($1, titulo),
        genero = COALESCE($2, genero),
        ano    = COALESCE($3, ano),
        poster = COALESCE($4, poster)
       WHERE id=$5 RETURNING *`,
      [titulo ?? null, genero ?? null, (ano===''||ano==null)? null : Number(ano), poster ?? null, id]
    );
    if (!rows[0]) return res.status(404).json({ error: 'não encontrado' });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/filmes/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!id) return res.status(400).json({ error: 'id inválido' });
  try {
    const r = await pool.query('DELETE FROM filmes WHERE id=$1', [id]);
    if (!r.rowCount) return res.status(404).json({ error: 'não encontrado' });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

async function ensureSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS filmes (
      id SERIAL PRIMARY KEY,
      titulo TEXT NOT NULL,
      genero TEXT,
      ano INTEGER,
      poster TEXT,
      criado_em TIMESTAMPTZ DEFAULT NOW()
    );
  `);
}

(async () => {
  try {
    await ensureSchema();
    app.listen(PORT, () => {
      console.log(`🔥 IFLIX (Postgres) on http://localhost:${PORT}`);
    });
  } catch (e) {
    console.error('❌ Falha ao iniciar:', e);
    process.exit(1);
  }
})();