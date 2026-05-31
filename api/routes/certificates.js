const express = require('express');
const router = express.Router();
const { pool } = require('../db');

router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM certificates ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { title, issuer, date, image_url, credential_url } = req.body;
  try {
    const { rows } = await pool.query(
      'INSERT INTO certificates (title, issuer, date, image_url, credential_url) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [title, issuer, date, image_url, credential_url]
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { title, issuer, date, image_url, credential_url } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE certificates SET title=$1, issuer=$2, date=$3, image_url=$4, credential_url=$5 WHERE id=$6 RETURNING *',
      [title, issuer, date, image_url, credential_url, req.params.id]
    );
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM certificates WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
