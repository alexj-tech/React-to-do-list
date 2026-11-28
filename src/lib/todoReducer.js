// All changes to the todo list go through this reducer.
// It is a pure function (no side effects), so it is easy to test.

export const PRIORITIES = ['low', 'medium', 'high']

let counter = 0
function newId() {
  // Unique enough for a browser app: time + a counter
  counter += 1
  return `${Date.now().toString(36)}-${counter}`
}

export function todoReducer(todos, action) {
  switch (action.type) {
    case 'add':
      return [
        {
          id: action.id ?? newId(),
          title: action.title.trim(),
          priority: action.priority ?? 'medium',
          dueDate: action.dueDate || null,
          done: false,
          createdAt: action.createdAt ?? new Date().toISOString(),
        },
        ...todos,
      ]

    case 'toggle':
      return todos.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t))

    case 'edit':
      return todos.map((t) =>
        t.id === action.id ? { ...t, ...action.changes, title: (action.changes.title ?? t.title).trim() } : t,
      )

    case 'delete':
      return todos.filter((t) => t.id !== action.id)

    case 'clearCompleted':
      return todos.filter((t) => !t.done)

    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}
