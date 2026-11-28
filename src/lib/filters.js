// Functions that decide which todos to show and in what order.

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 }

// status: 'all' | 'active' | 'done', query: text from the search box
export function filterTodos(todos, { status = 'all', query = '' } = {}) {
  const q = query.trim().toLowerCase()
  return todos.filter((t) => {
    if (status === 'active' && t.done) return false
    if (status === 'done' && !t.done) return false
    if (q && !t.title.toLowerCase().includes(q)) return false
    return true
  })
}

// Open tasks first, then by due date (no date last), then by priority
export function sortTodos(todos) {
  return [...todos].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1
    const da = a.dueDate ?? '9999-12-31'
    const db = b.dueDate ?? '9999-12-31'
    if (da !== db) return da < db ? -1 : 1
    return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
  })
}

// A task is overdue if it is not done and its due date is before today
export function isOverdue(todo, today = new Date().toISOString().slice(0, 10)) {
  return !todo.done && Boolean(todo.dueDate) && todo.dueDate < today
}

export function countTodos(todos) {
  const done = todos.filter((t) => t.done).length
  return { total: todos.length, done, active: todos.length - done }
}
