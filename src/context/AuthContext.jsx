import { createContext, useContext, useState } from 'react'
import { loginUser, registerUser } from '../lib/auth'
import { loadJSON, saveJSON } from '../lib/storage'

const SESSION_KEY = 'todo-app:session'
const AuthContext = createContext(null)

// Keeps track of who is logged in and shares it with every page
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadJSON(SESSION_KEY, null))

  async function register(data) {
    return registerUser(data)
  }

  async function login(data) {
    const loggedIn = await loginUser(data)
    saveJSON(SESSION_KEY, loggedIn)
    setUser(loggedIn)
    return loggedIn
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
