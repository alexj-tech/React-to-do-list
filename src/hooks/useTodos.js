import { useEffect, useReducer } from 'react'
import { todoReducer } from '../lib/todoReducer'
import { loadJSON, saveJSON } from '../lib/storage'

// Todo list for one user, saved in localStorage after every change.
// Each user has their own key, so two accounts never see each other's tasks.
export function useTodos(email) {
  const key = `todo-app:todos:${email}`
  const [todos, dispatch] = useReducer(todoReducer, key, (k) => loadJSON(k, []))

  useEffect(() => {
    saveJSON(key, todos)
  }, [key, todos])

  return {
    todos,
    addTodo: (todo) => dispatch({ type: 'add', ...todo }),
    toggleTodo: (id) => dispatch({ type: 'toggle', id }),
    editTodo: (id, changes) => dispatch({ type: 'edit', id, changes }),
    deleteTodo: (id) => dispatch({ type: 'delete', id }),
    clearCompleted: () => dispatch({ type: 'clearCompleted' }),
  }
}
