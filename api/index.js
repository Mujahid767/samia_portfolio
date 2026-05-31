const express = require('express');
const cors = require('cors');
const { initDB } = require('./db');
const projectsRouter = require('./routes/projects');
const skillsRouter = require('./routes/skills');
const certsRouter = require('./routes/certificates');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/projects', projectsRouter);
app.use('/api/skills', skillsRouter);
app.use('/api/certificates', certsRouter);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

initDB().catch(err => console.error('DB init error:', err.message));

if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
