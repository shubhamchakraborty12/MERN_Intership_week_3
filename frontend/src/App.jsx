import { useEffect, useState } from 'react';
import { createTask, deleteTask, fetchTasks, updateTask } from './services/api';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTasks = async () => {
    try {
      setError('');
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddTask = async (text) => {
    try {
      const task = await createTask(text);
      setTasks((current) => [task, ...current]);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleCompleted = async (task) => {
    try {
      const updated = await updateTask(task._id, { completed: !task.completed });
      setTasks((current) => current.map((item) => (item._id === updated._id ? updated : item)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdateText = async (id, text) => {
    try {
      const updated = await updateTask(id, { text });
      setTasks((current) => current.map((item) => (item._id === updated._id ? updated : item)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app-shell">
      <div className="panel">
        <header>
          <h1>MERN Task Manager</h1>
          <p>Fully integrated Express + MongoDB backend with React frontend.</p>
        </header>

        <TaskForm onAddTask={handleAddTask} />

        {error && <div className="message error">{error}</div>}
        {loading ? (
          <div className="message info">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="message info">No tasks yet. Add one to get started.</div>
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onDelete={handleDelete}
                onToggleCompleted={handleToggleCompleted}
                onUpdateText={handleUpdateText}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
