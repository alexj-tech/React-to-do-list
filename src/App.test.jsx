// End-to-end style test of the main user journey, running in jsdom
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './context/AuthContext'

function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  )
}

// Add a task and wait until the form has reset
async function addTask(user, title) {
  const input = await screen.findByLabelText('New task')
  await user.type(input, title)
  await user.click(screen.getByRole('button', { name: 'Add task' }))
  await waitFor(() => expect(input).toHaveValue(''))
}

async function registerAndLogin(user) {
  await user.type(screen.getByPlaceholderText('username'), 'alex')
  await user.type(screen.getByPlaceholderText('email'), 'alex@example.com')
  await user.type(screen.getByPlaceholderText('password'), 'secret123')
  await user.type(screen.getByPlaceholderText('confirm password'), 'secret123')
  await user.click(screen.getByRole('button', { name: 'Register' }))

  // Redirected to login with the email already filled in
  expect(await screen.findByText(/account created/i)).toBeInTheDocument()
  await user.type(screen.getByPlaceholderText('password'), 'secret123')
  await user.click(screen.getByRole('button', { name: 'Login' }))
}

describe('App', () => {
  it('sends visitors who are not logged in to the login page', () => {
    renderApp('/dashboard')
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
  })

  it('shows validation errors on the register form', async () => {
    const user = userEvent.setup()
    renderApp('/register')
    await user.type(screen.getByPlaceholderText('password'), 'short')
    await user.click(screen.getByRole('button', { name: 'Register' }))
    expect(await screen.findByText('Username is required')).toBeInTheDocument()
    expect(screen.getByText('At least 8 characters')).toBeInTheDocument()
  })

  it('rejects a wrong password', async () => {
    const user = userEvent.setup()
    renderApp('/register')
    await user.type(screen.getByPlaceholderText('username'), 'alex')
    await user.type(screen.getByPlaceholderText('email'), 'alex@example.com')
    await user.type(screen.getByPlaceholderText('password'), 'secret123')
    await user.type(screen.getByPlaceholderText('confirm password'), 'secret123')
    await user.click(screen.getByRole('button', { name: 'Register' }))
    await screen.findByText(/account created/i)

    await user.type(screen.getByPlaceholderText('password'), 'wrongpass')
    await user.click(screen.getByRole('button', { name: 'Login' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Wrong email or password')
  })

  it('lets a user register, log in, add, complete, filter and delete tasks', async () => {
    const user = userEvent.setup()
    renderApp('/register')
    await registerAndLogin(user)

    expect(await screen.findByText(/hi alex/i)).toBeInTheDocument()

    // Add two tasks
    await addTask(user, 'Update CV')
    await addTask(user, 'Apply for jobs')
    expect(screen.getByText('Update CV')).toBeInTheDocument()
    expect(screen.getByText(/you have 2 open tasks/i)).toBeInTheDocument()

    // Complete one, then show only active tasks
    await user.click(screen.getByLabelText('Mark "Update CV" as done'))
    await user.click(screen.getByRole('tab', { name: /active/i }))
    expect(screen.queryByText('Update CV')).not.toBeInTheDocument()
    expect(screen.getByText('Apply for jobs')).toBeInTheDocument()

    // Search and delete
    await user.click(screen.getByRole('tab', { name: /all/i }))
    await user.type(screen.getByLabelText('Search tasks'), 'apply')
    expect(screen.queryByText('Update CV')).not.toBeInTheDocument()
    await user.click(screen.getByLabelText('Delete "Apply for jobs"'))
    expect(screen.getByText(/no tasks here/i)).toBeInTheDocument()
  })

  it('keeps tasks after a page reload', async () => {
    const user = userEvent.setup()
    const { unmount } = renderApp('/register')
    await registerAndLogin(user)
    await addTask(user, 'Saved task')
    unmount()

    renderApp('/')
    expect(await screen.findByText('Saved task')).toBeInTheDocument()
  })
})
