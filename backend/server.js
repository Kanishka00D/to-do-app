import express from 'express';
import cors from 'cors';
import tasksRouter from './routes/tasks.js';

const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
  })
);
app.use(express.json());

app.use('/api/tasks', tasksRouter);

const PORT = 4000;
app.listen(PORT, () =>
  console.log(`✅ Backend running on http://localhost:${PORT}`)
);
