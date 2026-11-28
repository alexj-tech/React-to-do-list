import { todoReducer } from './todoReducer'

const base = [
  { id: '1', title: 'Write report', priority: 'high', dueDate: null, done: false },
  { id: '2', title: 'Buy milk', priority: 'low', dueDate: null, done: true },
]

describe('todoReducer', () => {
  it('adds a new task at the top with trimmed title', () => {
    const result = todoReducer(base, { type: 'add', id: '3', title: '  Call bank  ', priority: 'medium' })
    expect(result).toHaveLength(3)
    expect(result[0]).toMatchObject({ id: '3', title: 'Call bank', done: false, priority: 'medium' })
  })

  it('toggles done on one task only', () => {
    const result = todoReducer(base, { type: 'toggle', id: '1' })
    expect(result[0].done).toBe(true)
    expect(result[1].done).toBe(true)
  })

  it('edits the title', () => {
    const result = todoReducer(base, { type: 'edit', id: '1', changes: { title: ' Finish report ' } })
    expect(result[0].title).toBe('Finish report')
  })

  it('deletes a task', () => {
    expect(todoReducer(base, { type: 'delete', id: '2' }).map((t) => t.id)).toEqual(['1'])
  })

  it('clears completed tasks', () => {
    expect(todoReducer(base, { type: 'clearCompleted' }).map((t) => t.id)).toEqual(['1'])
  })

  it('does not change the original array', () => {
    todoReducer(base, { type: 'toggle', id: '1' })
    expect(base[0].done).toBe(false)
  })

  it('throws on unknown actions', () => {
    expect(() => todoReducer(base, { type: 'nope' })).toThrow('Unknown action')
  })
})
