import { useAuth } from '../context/AuthContext'

// Top bar: app name, search box and the user menu
const Navigation = ({ search, onSearchChange }) => {
  const { user, logout } = useAuth()
  const initial = user?.username?.[0]?.toUpperCase() ?? '?'

  return (
    <div className="navbar bg-primary text-primary-content px-4">
      <div className="flex-1">
        <span className="text-xl font-bold">React Todo App</span>
      </div>
      <div className="flex-none gap-2">
        <input
          type="search"
          aria-label="Search tasks"
          placeholder="Search tasks"
          className="input input-bordered input-sm w-32 md:w-64 text-base-content"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" aria-label="User menu" className="btn btn-ghost btn-circle avatar placeholder">
            <div className="bg-neutral text-neutral-content w-10 rounded-full">
              <span>{initial}</span>
            </div>
          </div>
          <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 text-base-content rounded-box w-56">
            <li className="menu-title">
              <span>{user?.username}</span>
              <span className="font-normal">{user?.email}</span>
            </li>
            <li>
              <button onClick={logout}>Logout</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Navigation
