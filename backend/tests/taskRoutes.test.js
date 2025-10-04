import request from 'supertest';
import app from '../index.js';
import db from '../db.js';

beforeAll(async () => {
  const database = await db;
  await database.exec(
    'CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, title TEXT, description TEXT, completed INTEGER DEFAULT 0)'
  );
  await database.exec('DELETE FROM tasks');
});

afterAll(async () => {
  const database = await db;
  await database.close();
});

describe('Task API', () => {
  it('should create and fetch tasks', async () => {
    const createRes = await request(app)
      .post('/api/tasks')
      .send({ title: 'Integration Task', description: 'Check route' });
    expect(createRes.statusCode).toBe(201);

    const getRes = await request(app).get('/api/tasks');
    expect(getRes.statusCode).toBe(200);
    expect(getRes.body.length).toBeGreaterThan(0);
  });

  it('should mark task as completed', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Complete Task', description: 'Done soon' });
    const taskId = res.body.id;

    const completeRes = await request(app).put(`/api/tasks/${taskId}/complete`);
    expect(completeRes.statusCode).toBe(200);

    const tasks = await request(app).get('/api/tasks');
    const completedTask = tasks.body.find((t) => t.id === taskId);
    expect(completedTask).toBeUndefined(); // completed tasks disappear
  });
});
