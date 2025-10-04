import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function App() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${API}/api/tasks`);
      const data = await res.json();
      setTasks(data.slice(0, 5)); // safety: ensure we only show 5
    } catch (err) {
      console.error('Fetch tasks error', err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async ({ title, description }) => {
    try {
      const res = await fetch(`${API}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      });
      if (!res.ok) throw new Error('Create failed');
      const created = await res.json();
      setTasks((prev) => [created, ...prev].slice(0, 5));
    } catch (err) {
      console.error('Add task error', err);
    }
  };

  const completeTask = async (id) => {
    try {
      const res = await fetch(`${API}/api/tasks/${id}/complete`, {
        method: 'PATCH',
      });
      if (!res.ok) throw new Error('Complete failed');
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error('Complete task error', err);
    }
  };

  return (
    <div className='min-h-screen bg-black p-6'>
      <div className='max-w-5xl mx-auto'>
        <div className='flex flex-col items-center text-white mb-7'>
          <h1 className='text-2xl font-bold'>Todo List</h1>
          <p className='text-gray-400 text-sm'>Your simple task manager</p>
        </div>
        <div className='md:flex gap-x-10'>
          <div>
            <h1 className='text-white text-lg font-semibold mb-3'>
              Create New Task :
            </h1>
            <TaskForm onAdd={addTask} />
          </div>
          <div>
            <h1 className='text-white text-lg font-semibold mb-3'>
              Recent Tasks :
            </h1>
            <TaskList tasks={tasks} onComplete={completeTask} />
          </div>
        </div>
      </div>
    </div>
  );
}
