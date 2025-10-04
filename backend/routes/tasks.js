import express from 'express';
import {
  getRecentTasks,
  createTask,
  completeTask,
} from '../controllers/tasksController.js';

const router = express.Router();

router.get('/', getRecentTasks);
router.post('/', createTask);
router.patch('/:id/complete', completeTask);

export default router;
