import db from '../db.js';

export const getRecentTasks = (req, res) => {
  try {
    const stmt = db.prepare(`
      SELECT id, title, description, completed, created_at
      FROM tasks
      WHERE completed = 0
      ORDER BY datetime(created_at) DESC
      LIMIT 5
    `);
    const tasks = stmt.all();
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const createTask = (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const insert = db.prepare(
      'INSERT INTO tasks (title, description) VALUES (?, ?)'
    );
    const info = insert.run(
      title.trim(),
      description ? description.trim() : ''
    );

    const task = db
      .prepare('SELECT * FROM tasks WHERE id = ?')
      .get(info.lastInsertRowid);
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const completeTask = (req, res) => {
  try {
    const { id } = req.params;
    const update = db.prepare('UPDATE tasks SET completed = 1 WHERE id = ?');
    const info = update.run(id);

    if (info.changes === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};
