const express = require('express');
const router = express.Router();
const { pool } = require('../db');

router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM projects ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { title, description, tags, image_url, live_url, github_url } = req.body;
  try {
    const { rows } = await pool.query(
      'INSERT INTO projects (title, description, tags, image_url, live_url, github_url) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [title, description, tags, image_url, live_url, github_url]
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { title, description, tags, image_url, live_url, github_url } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE projects SET title=$1, description=$2, tags=$3, image_url=$4, live_url=$5, github_url=$6 WHERE id=$7 RETURNING *',
      [title, description, tags, image_url, live_url, github_url, req.params.id]
    );
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM projects WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
