const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchTasks = async () => {
  const response = await fetch(`${BASE_URL}/tasks`);
  if (!response.ok) throw new Error('Unable to load tasks');
  return response.json();
};

export const createTask = async (text) => {
  const response = await fetch(`${BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Unable to create task');
  }

  return response.json();
};

export const updateTask = async (id, payload) => {
  const response = await fetch(`${BASE_URL}/update/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Unable to update task');
  }

  return response.json();
};

export const deleteTask = async (id) => {
  const response = await fetch(`${BASE_URL}/delete/${id}`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Unable to delete task');
  }

  return response.json();
};
