import { useState } from 'react';

function TaskItem({ task, onDelete, onToggleCompleted, onUpdateText }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);

  const handleSave = async () => {
    if (!draft.trim() || draft === task.text) {
      setEditing(false);
      return;
    }
    await onUpdateText(task._id, draft.trim());
    setEditing(false);
  };

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div className="task-meta">
        <label className="task-checkbox">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleCompleted(task)}
          />
          <span>{task.completed ? 'Completed' : 'Pending'}</span>
        </label>
      </div>

      {editing ? (
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          rows="2"
        />
      ) : (
        <p className="task-text">{task.text}</p>
      )}

      <div className="task-actions">
        {editing ? (
          <>
            <button type="button" onClick={handleSave} className="primary">
              Save
            </button>
            <button type="button" onClick={() => setEditing(false)}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button type="button" onClick={() => setEditing(true)}>
              Edit
            </button>
            <button type="button" onClick={() => onDelete(task._id)} className="danger">
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskItem;
