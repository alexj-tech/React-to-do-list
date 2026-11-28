import { useState } from 'react'
import Navigation from '../components/Navigation'
import TodoForm from '../components/TodoForm'
import TodoTable from '../components/TodoTable'
import TodoToolbar from '../components/TodoToolbar'
import { useAuth } from '../context/AuthContext'
import { useTodos } from '../hooks/useTodos'
import { countTodos, filterTodos, sortTodos } from '../lib/filters'

const DashboardPage = () => {
  const { user } = useAuth()
  const { todos, addTodo, toggleTodo, editTodo, deleteTodo, clearCompleted } = useTodos(user.email)
  const [status, setStatus] = useState('all')
  const [search, setSearch] = useState('')

  const visible = sortTodos(filterTodos(todos, { status, query: search }))
  const counts = countTodos(todos)

  return (
    <div className="min-h-screen bg-base-200">
      <Navigation search={search} onSearchChange={setSearch} />
      <main className="max-w-4xl mx-auto p-4 space-y-4">
        <h2 className="text-2xl font-semibold">Hi {user.username}, you have {counts.active} open tasks</h2>
        <div className="card bg-base-100 shadow">
          <div className="card-body gap-4">
            <TodoForm onAdd={addTodo} />
            <TodoToolbar status={status} onStatusChange={setStatus} counts={counts} onClearCompleted={clearCompleted} />
            <TodoTable todos={visible} onToggle={toggleTodo} onEdit={editTodo} onDelete={deleteTodo} />
          </div>
        </div>
      </main>
    </div>
  )
}

export default DashboardPage
