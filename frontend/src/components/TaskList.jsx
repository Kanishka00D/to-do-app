// frontend/src/components/TaskList.jsx
export default function TaskList({ tasks, onComplete }) {
  if (!tasks.length) return <div className='text-gray-500'>No tasks yet.</div>;

  return (
    <ul className='space-y-3'>
      {tasks.map((task) => (
        <li
          key={task.id}
          className='text-white p-4 border border-gray-700 rounded-xl shadow flex justify-between items-end'
        >
          <div>
            <div className='font-semibold'>{task.title}</div>
            {task.description && (
              <div className='text-sm text-gray-400 mt-1'>
                {task.description}
              </div>
            )}
            <div className='text-xs text-gray-500 mt-1'>
              {new Date(task.created_at).toLocaleString()}
            </div>
          </div>
          <div>
            <button
              onClick={() => onComplete(task.id)}
              className='px-3 py-1 border border-blue-800 rounded text-sm cursor-pointer hover:bg-blue-600 active:bg-blue-700'
              aria-label={`Complete ${task.title}`}
            >
              Done
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
