import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { PRIORITIES } from '../lib/todoReducer'

const schema = yup.object({
  title: yup.string().trim().required('Write a task first').max(120, 'Keep it under 120 characters'),
  priority: yup.string().oneOf(PRIORITIES).required(),
  dueDate: yup.string().nullable(),
})

// Form to add a new task
const TodoForm = ({ onAdd }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { title: '', priority: 'medium', dueDate: '' },
  })

  const submit = (data) => {
    onAdd(data)
    reset({ title: '', priority: data.priority, dueDate: '' })  // keep the chosen priority
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-col md:flex-row gap-2 md:items-start" noValidate>
      <div className="flex-1">
        <input
          type="text"
          aria-label="New task"
          placeholder="What do you need to do?"
          className="input input-bordered w-full"
          {...register('title')}
        />
        {errors.title && <p className="text-error text-sm mt-1">{errors.title.message}</p>}
      </div>
      <select aria-label="Priority" className="select select-bordered" {...register('priority')}>
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {p[0].toUpperCase() + p.slice(1)} priority
          </option>
        ))}
      </select>
      <input type="date" aria-label="Due date" className="input input-bordered" {...register('dueDate')} />
      <button type="submit" className="btn btn-primary">
        Add task
      </button>
    </form>
  )
}

export default TodoForm
