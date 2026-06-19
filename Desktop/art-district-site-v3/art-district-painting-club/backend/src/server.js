const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const app = express();
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Test route
app.get('/test', async (req, res) => {
  try {
    const [tables] = await db.query('SHOW TABLES');
    res.json({ message: "Connexion réussie à WAMP !", tables });
  } catch (error) {
    res.status(500).json({ error: "Impossible de se connecter : " + error.message });
  }
});

// Ateliers
app.get('/api/ateliers', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM ateliers WHERE actif = 1');
  res.json({ success: true, data: rows });
});

// Sessions
app.get('/api/sessions', async (req, res) => {
  const { atelier_id } = req.query;
  let q = 'SELECT s.*, a.titre, a.prix FROM sessions s JOIN ateliers a ON s.atelier_id = a.id WHERE s.date_heure >= NOW()';
  const params = [];
  if (atelier_id) { q += ' AND s.atelier_id = ?'; params.push(atelier_id); }
  const [rows] = await db.query(q, params);
  res.json({ success: true, data: rows });
});

// Réservations
app.post('/api/reservations', async (req, res) => {
  const { membre_id, session_id } = req.body;
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const [[session]] = await conn.query('SELECT places_restantes FROM sessions WHERE id = ? FOR UPDATE', [session_id]);
    if (!session || session.places_restantes <= 0) {
      await conn.rollback();
      return res.status(409).json({ success: false, message: 'Session complète' });
    }
    await conn.query('INSERT INTO reservations (membre_id, session_id) VALUES (?,?)', [membre_id, session_id]);
    await conn.query('UPDATE sessions SET places_restantes = places_restantes - 1 WHERE id = ?', [session_id]);
    await conn.commit();
    res.status(201).json({ success: true });
  } catch (e) {
    await conn.rollback();
    res.status(500).json({ success: false, message: e.message });
  } finally {
    conn.release();
  }
});

// Événements
app.get('/api/evenements', async (req, res) => {
  const [rows] = await db.query("SELECT * FROM evenements WHERE date_heure >= NOW() AND statut='publié' ORDER BY date_heure ASC");
  res.json({ success: true, data: rows });
});

// Galerie
app.get('/api/galerie', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM oeuvres ORDER BY created_at DESC');
  res.json({ success: true, data: rows });
});

// Contact
app.post('/api/contact', async (req, res) => {
  const { prenom, nom, email, sujet, message } = req.body;
  await db.query('INSERT INTO contacts (prenom, nom, email, sujet, message) VALUES (?,?,?,?,?)', [prenom, nom, email, sujet, message]);
  res.status(201).json({ success: true, message: 'Message envoyé' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend Art District sur http://localhost:${PORT}`));
