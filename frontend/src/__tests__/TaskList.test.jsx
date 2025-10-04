import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskList from '../components/TaskList.jsx';

test('renders task titles', () => {
  const tasks = [
    { id: 1, title: 'Task A' },
    { id: 2, title: 'Task B' },
  ];
  render(<TaskList tasks={tasks} />);
  expect(screen.getByText('Task A')).toBeInTheDocument();
  expect(screen.getByText('Task B')).toBeInTheDocument();
});
