import db from '../db.js';
import { createTask } from '../controllers/taskController.js';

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

test('should create a new task', async () => {
  const req = { body: { title: 'Test Task', description: 'Test Desc' } };
  const res = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
  };

  await createTask(req, res);
  expect(res.status).toHaveBeenCalledWith(201);
  expect(res.json).toHaveBeenCalledWith(
    expect.objectContaining({ title: 'Test Task' })
  );
});
