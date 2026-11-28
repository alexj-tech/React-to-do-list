import { countTodos, filterTodos, isOverdue, sortTodos } from './filters'

const todos = [
  { id: 'a', title: 'Pay rent', priority: 'high', dueDate: '2026-12-01', done: false },
  { id: 'b', title: 'Gym', priority: 'low', dueDate: null, done: false },
  { id: 'c', title: 'Pay phone bill', priority: 'medium', dueDate: '2026-11-20', done: true },
  { id: 'd', title: 'Book flights', priority: 'medium', dueDate: '2026-11-25', done: false },
]

describe('filterTodos', () => {
  it('filters by status', () => {
    expect(filterTodos(todos, { status: 'active' }).map((t) => t.id)).toEqual(['a', 'b', 'd'])
    expect(filterTodos(todos, { status: 'done' }).map((t) => t.id)).toEqual(['c'])
  })

  it('searches the title without caring about case', () => {
    expect(filterTodos(todos, { query: 'PAY' }).map((t) => t.id)).toEqual(['a', 'c'])
  })
})

describe('sortTodos', () => {
  it('puts open tasks first, then by due date, tasks without date last', () => {
    expect(sortTodos(todos).map((t) => t.id)).toEqual(['d', 'a', 'b', 'c'])
  })
})

describe('isOverdue', () => {
  it('is true only for open tasks with a past due date', () => {
    expect(isOverdue(todos[3], '2026-11-29')).toBe(true)
    expect(isOverdue(todos[2], '2026-11-29')).toBe(false) // done
    expect(isOverdue(todos[1], '2026-11-29')).toBe(false) // no date
  })
})

describe('countTodos', () => {
  it('counts total, active and done', () => {
    expect(countTodos(todos)).toEqual({ total: 4, active: 3, done: 1 })
  })
})
