const { Pool } = require('pg');

const pool = new Pool({
  connectionString: 'postgresql://neondb_owner:npg_VNPXDYt0L1Fo@ep-twilight-dream-ap4jpdmf-pooler.c-7.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: { rejectUnauthorized: false },
});

const initDB = async () => {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        tags TEXT[],
        image_url TEXT,
        live_url TEXT,
        github_url TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS skills (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT DEFAULT 'General',
        level INTEGER DEFAULT 80
      );

      CREATE TABLE IF NOT EXISTS certificates (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        issuer TEXT,
        date TEXT,
        image_url TEXT,
        credential_url TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    // Seed default skills if table is empty
    const { rows } = await client.query('SELECT COUNT(*) FROM skills');
    if (parseInt(rows[0].count) === 0) {
      await client.query(`
        INSERT INTO skills (name, category, level) VALUES
          ('Python', 'Programming', 90),
          ('n8n Automation', 'Automation', 85),
          ('Agentic AI', 'AI/ML', 82),
          ('Generative AI', 'AI/ML', 85),
          ('LLM Integration', 'AI/ML', 80),
          ('RAG Systems', 'AI/ML', 78),
          ('Prompt Engineering', 'AI/ML', 88),
          ('Data Analysis', 'Programming', 75)
      `);
    }

    console.log('✅ Database initialized successfully');
  } catch (err) {
    console.error('❌ DB init error:', err.message);
  } finally {
    client.release();
  }
};

module.exports = { pool, initDB };
