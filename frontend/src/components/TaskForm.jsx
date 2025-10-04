// frontend/src/components/TaskForm.jsx
import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), description: description.trim() });
    setTitle('');
    setDescription('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='mb-4 text-white border border-gray-700 p-4 rounded-xl'
    >
      <label className='font-semibold text-sm'>Title</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className='w-full px-2 py-1 mt-1 mb-4 text-sm border border-gray-700 rounded'
        placeholder='e.g. Buy Milk'
      />
      <label className='font-semibold text-sm'>Description (optional)</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className='w-full px-2 py-1 mt-1 mb-2 text-sm border border-gray-700 rounded'
        placeholder='e.g. From the milk bar'
      />
      <div>
        <button
          type='submit'
          className='w-full py-2 text-sm bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-600 active:bg-blue-700'
        >
          Add Task
        </button>
      </div>
    </form>
  );
}
