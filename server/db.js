import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { INITIAL_DATA, DEMO_USERS } from '../src/data/seedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'skillquest.db');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('busy_timeout = 5000');
db.pragma('foreign_keys = ON');

export function hashPassword(password) {
  return crypto.createHash('sha256').update(String(password)).digest('hex');
}

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'student',
      password_hash TEXT NOT NULL,
      school_id TEXT,
      group_id TEXT,
      xp INTEGER NOT NULL DEFAULT 0,
      streak INTEGER NOT NULL DEFAULT 0,
      badges_json TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      expires_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS questions (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      prompt TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'General',
      difficulty TEXT NOT NULL DEFAULT 'Beginner',
      options_json TEXT NOT NULL DEFAULT '[]',
      correct_answer TEXT NOT NULL DEFAULT '',
      points INTEGER NOT NULL DEFAULT 100,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS submissions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      question_id TEXT NOT NULL,
      selected_answer TEXT NOT NULL,
      is_correct INTEGER NOT NULL DEFAULT 0,
      score INTEGER NOT NULL DEFAULT 0,
      submitted_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, question_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS app_meta (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const userCount = db.prepare('SELECT COUNT(*) AS cnt FROM users').get().cnt;
  if (userCount === 0) {
    const insertUser = db.prepare(`
      INSERT OR IGNORE INTO users (id, username, email, name, role, password_hash, school_id, group_id, status)
      VALUES (@id, @username, @email, @name, @role, @password_hash, @school_id, @group_id, 'active')
    `);
    const seedUsers = db.transaction((users) => {
      for (const u of users) {
        insertUser.run({
          id: u.id || `usr_${crypto.randomUUID().slice(0, 8)}`,
          username: (u.email || u.name).toLowerCase(),
          email: u.email.toLowerCase(),
          name: u.name,
          role: u.role || 'student',
          password_hash: hashPassword(u.password || 'demo123'),
          school_id: u.schoolId || null,
          group_id: u.groupId || null,
        });
      }
    });
    seedUsers(DEMO_USERS);
  }

  const qCount = db.prepare('SELECT COUNT(*) AS cnt FROM questions').get().cnt;
  if (qCount === 0 && Array.isArray(INITIAL_DATA.quests)) {
    const insertQ = db.prepare(`
      INSERT OR IGNORE INTO questions (id, title, prompt, category, difficulty, options_json, correct_answer, points)
      VALUES (@id, @title, @prompt, @category, @difficulty, @options_json, @correct_answer, @points)
    `);
    const seedQuestions = db.transaction((quests) => {
      for (const q of quests) {
        insertQ.run({
          id: String(q.id),
          title: String(q.title || 'Untitled Quest'),
          prompt: String(q.description || q.prompt || q.title || ''),
          category: String(q.category || 'General'),
          difficulty: String(q.difficulty || 'Beginner'),
          options_json: JSON.stringify(q.options || ['Option A', 'Option B', 'Option C', 'Option D']),
          correct_answer: String(q.correctAnswer || 'Option A'),
          points: Number(q.xp || q.points || 100),
        });
      }
    });
    seedQuestions(INITIAL_DATA.quests);
  }
}

initDb();

export default db;
