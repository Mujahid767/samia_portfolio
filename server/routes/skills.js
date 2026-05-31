const express = require('express');
const router = express.Router();
const { pool } = require('../db');

router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM skills ORDER BY category, name');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { name, category, level } = req.body;
  try {
    const { rows } = await pool.query(
      'INSERT INTO skills (name, category, level) VALUES ($1,$2,$3) RETURNING *',
      [name, category, level]
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { name, category, level } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE skills SET name=$1, category=$2, level=$3 WHERE id=$4 RETURNING *',
      [name, category, level, req.params.id]
    );
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM skills WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
