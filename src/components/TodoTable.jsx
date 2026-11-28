import { useState } from 'react'
import { isOverdue } from '../lib/filters'

const BADGE = { high: 'badge-error', medium: 'badge-warning', low: 'badge-ghost' }

// Table of tasks with complete / edit / delete actions
const TodoTable = ({ todos, onToggle, onEdit, onDelete }) => {
  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState('')

  if (todos.length === 0) {
    return <p className="text-center opacity-60 py-10">No tasks here. Add one above.</p>
  }

  const startEdit = (todo) => {
    setEditingId(todo.id)
    setDraft(todo.title)
  }

  const saveEdit = (id) => {
    if (draft.trim()) onEdit(id, { title: draft })
    setEditingId(null)
  }

  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead>
          <tr>
            <th className="w-10">Done</th>
            <th>Task</th>
            <th>Priority</th>
            <th>Due</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo) => (
            <tr key={todo.id} className={todo.done ? 'opacity-50' : ''}>
              <td>
                <input
                  type="checkbox"
                  className="checkbox checkbox-primary"
                  aria-label={`Mark "${todo.title}" as done`}
                  checked={todo.done}
                  onChange={() => onToggle(todo.id)}
                />
              </td>
              <td>
                {editingId === todo.id ? (
                  <input
                    autoFocus
                    aria-label="Edit task"
                    className="input input-bordered input-sm w-full"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit(todo.id)
                      if (e.key === 'Escape') setEditingId(null)
                    }}
                    onBlur={() => saveEdit(todo.id)}
                  />
                ) : (
                  <span className={todo.done ? 'line-through' : ''}>{todo.title}</span>
                )}
              </td>
              <td>
                <span className={`badge ${BADGE[todo.priority]}`}>{todo.priority}</span>
              </td>
              <td className={isOverdue(todo) ? 'text-error font-semibold' : ''}>
                {todo.dueDate ?? '-'}
                {isOverdue(todo) && ' (overdue)'}
              </td>
              <td className="text-right whitespace-nowrap">
                <button className="btn btn-ghost btn-xs" onClick={() => startEdit(todo)} aria-label={`Edit "${todo.title}"`}>
                  Edit
                </button>
                <button
                  className="btn btn-ghost btn-xs text-error"
                  onClick={() => onDelete(todo.id)}
                  aria-label={`Delete "${todo.title}"`}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TodoTable
