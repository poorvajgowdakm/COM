import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import db, { hashPassword } from './db.js';
import { INITIAL_DATA } from '../src/data/seedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT) || 3001;

const app = express();
app.use(express.json({ limit: '1mb' }));

// CORS for LAN / dev
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Session-Token');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

function extractToken(req) {
  const auth = req.headers.authorization;
  if (auth && auth.startsWith('Bearer ')) {
    return auth.slice(7).trim();
  }
  const headerToken = req.headers['x-session-token'];
  return typeof headerToken === 'string' ? headerToken.trim() : null;
}

function sanitizeUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    username: row.username,
    email: row.email,
    name: row.name,
    role: row.role,
    schoolId: row.school_id,
    groupId: row.group_id,
    xp: row.xp,
    streak: row.streak,
    status: row.status,
  };
}

function requireAuth(req, res, next) {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({ error: 'Missing session token' });
  }
  const session = db
    .prepare(
      `SELECT s.token, u.* FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token = ? AND s.expires_at > datetime('now')`
    )
    .get(token);

  if (!session) {
    return res.status(401).json({ error: 'Invalid or expired session' });
  }
  req.sessionToken = token;
  req.user = sanitizeUser(session);
  next();
}

// POST /api/auth/login
app.post('/api/auth/login', (req, res) => {
  try {
    const { email, username, name, password, role } = req.body || {};
    const identifier = String(email || username || '').trim().toLowerCase();
    if (!identifier) {
      return res.status(400).json({ error: 'Email or username is required' });
    }

    let user = db
      .prepare('SELECT * FROM users WHERE lower(email) = ? OR lower(username) = ?')
      .get(identifier, identifier);

    if (!user) {
      // Auto-register new student on login if not found
      const newId = `stu_${crypto.randomUUID().slice(0, 8)}`;
      const displayName = String(name || identifier.split('@')[0] || 'Student').trim();
      const userRole = role === 'admin' || role === 'volunteer' ? 'student' : (role || 'student');
      const pwHash = hashPassword(password || 'student123');

      db.prepare(
        `INSERT INTO users (id, username, email, name, role, password_hash, status)
         VALUES (?, ?, ?, ?, ?, ?, 'active')`
      ).run(newId, identifier, identifier, displayName, userRole, pwHash);

      user = db.prepare('SELECT * FROM users WHERE id = ?').get(newId);
    } else if (password) {
      const pwHash = hashPassword(password);
      if (user.password_hash !== pwHash) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
    }

    const token = crypto.randomBytes(32).toString('hex');
    db.prepare(
      `INSERT INTO sessions (token, user_id, expires_at)
       VALUES (?, ?, datetime('now', '+7 days'))`
    ).run(token, user.id);

    return res.status(200).json({
      token,
      user: sanitizeUser(user),
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/auth/logout
app.post('/api/auth/logout', (req, res) => {
  const token = extractToken(req);
  if (token) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  }
  return res.status(200).json({ ok: true });
});

// GET /api/auth/me
app.get('/api/auth/me', requireAuth, (req, res) => {
  return res.status(200).json({ user: req.user });
});

// GET /api/questions
app.get('/api/questions', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM questions ORDER BY created_at ASC').all();
    const questions = rows.map((q) => ({
      id: q.id,
      title: q.title,
      prompt: q.prompt,
      description: q.prompt,
      category: q.category,
      difficulty: q.difficulty,
      options: JSON.parse(q.options_json || '[]'),
      points: q.points,
      xp: q.points,
    }));
    return res.status(200).json({ questions });
  } catch (err) {
    console.error('Questions fetch error:', err);
    return res.status(500).json({ error: 'Failed to load questions' });
  }
});

// POST /api/submissions
app.post('/api/submissions', requireAuth, (req, res) => {
  try {
    const { questionId, question_id, selectedAnswer, selected_answer } = req.body || {};
    const qId = questionId || question_id;
    const answer = selectedAnswer ?? selected_answer;

    if (!qId || answer === undefined || answer === null || String(answer).trim() === '') {
      return res.status(400).json({ error: 'questionId and selectedAnswer are required' });
    }

    const question = db.prepare('SELECT * FROM questions WHERE id = ?').get(qId);
    if (!question) {
      return res.status(404).json({ error: 'Question not found' });
    }

    const isCorrect = String(answer).trim() === String(question.correct_answer).trim() ? 1 : 0;
    const score = isCorrect ? question.points : 0;
    const subId = `sub_${crypto.randomUUID().slice(0, 8)}`;

    const saveSubmission = db.transaction(() => {
      const existing = db
        .prepare('SELECT id, is_correct FROM submissions WHERE user_id = ? AND question_id = ?')
        .get(req.user.id, qId);

      db.prepare(
        `INSERT INTO submissions (id, user_id, question_id, selected_answer, is_correct, score)
         VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(user_id, question_id) DO UPDATE SET
           selected_answer = excluded.selected_answer,
           is_correct = excluded.is_correct,
           score = excluded.score,
           submitted_at = datetime('now')`
      ).run(subId, req.user.id, qId, String(answer), isCorrect, score);

      if (isCorrect && (!existing || existing.is_correct === 0)) {
        db.prepare('UPDATE users SET xp = xp + ? WHERE id = ?').run(question.points, req.user.id);
      }

      return db
        .prepare('SELECT * FROM submissions WHERE user_id = ? AND question_id = ?')
        .get(req.user.id, qId);
    });

    const saved = saveSubmission();
    return res.status(201).json({
      submission: {
        id: saved.id,
        userId: saved.user_id,
        questionId: saved.question_id,
        selectedAnswer: saved.selected_answer,
        isCorrect: Boolean(saved.is_correct),
        score: saved.score,
        submittedAt: saved.submitted_at,
      },
    });
  } catch (err) {
    console.error('Submission error:', err);
    return res.status(500).json({ error: 'Failed to save submission' });
  }
});

// GET /api/submissions/me
app.get('/api/submissions/me', requireAuth, (req, res) => {
  try {
    const rows = db
      .prepare(
        `SELECT s.*, q.title AS question_title, q.category
         FROM submissions s
         JOIN questions q ON q.id = s.question_id
         WHERE s.user_id = ?
         ORDER BY s.submitted_at DESC`
      )
      .all(req.user.id);

    return res.status(200).json({
      submissions: rows.map((r) => ({
        id: r.id,
        userId: r.user_id,
        questionId: r.question_id,
        questionTitle: r.question_title,
        category: r.category,
        selectedAnswer: r.selected_answer,
        isCorrect: Boolean(r.is_correct),
        score: r.score,
        submittedAt: r.submitted_at,
      })),
    });
  } catch (err) {
    console.error('Fetch my submissions error:', err);
    return res.status(500).json({ error: 'Failed to load submissions' });
  }
});

// GET /api/admin/results
app.get('/api/admin/results', requireAuth, (req, res) => {
  try {
    const rows = db
      .prepare(
        `SELECT s.*, u.name AS student_name, u.email AS student_email, q.title AS question_title
         FROM submissions s
         JOIN users u ON u.id = s.user_id
         JOIN questions q ON q.id = s.question_id
         ORDER BY s.submitted_at DESC`
      )
      .all();

    return res.status(200).json({ results: rows });
  } catch (err) {
    console.error('Admin results error:', err);
    return res.status(500).json({ error: 'Failed to load results' });
  }
});

// GET /api/bootstrap - lightweight initial seed metadata for portals
app.get('/api/bootstrap', (req, res) => {
  return res.status(200).json({
    schools: INITIAL_DATA.schools || [],
    volunteers: INITIAL_DATA.volunteers || [],
    studentGroups: INITIAL_DATA.studentGroups || [],
  });
});

// GET /api/state - compatibility endpoint returning read-only seed + DB questions
app.get('/api/state', (req, res) => {
  const rows = db.prepare('SELECT * FROM questions ORDER BY created_at ASC').all();
  return res.status(200).json({
    schools: INITIAL_DATA.schools || [],
    volunteers: INITIAL_DATA.volunteers || [],
    studentGroups: INITIAL_DATA.studentGroups || [],
    quests: rows.map((q) => ({
      id: q.id,
      title: q.title,
      prompt: q.prompt,
      description: q.prompt,
      category: q.category,
      difficulty: q.difficulty,
      options: JSON.parse(q.options_json || '[]'),
      points: q.points,
      xp: q.points,
    })),
  });
});

// Serve static production build if available
if (fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  app.use(express.static(DIST_DIR));
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`SkillQuest server listening on http://0.0.0.0:${PORT}`);
});
