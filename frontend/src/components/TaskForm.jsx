import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [text, setText] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    await onAddTask(text.trim());
    setText('');
  };

  return (
    <form className="task-form" onSubmit={submit}>
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Add a new task"
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;
