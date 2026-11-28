// Simple account storage in the browser.
//
// NOTE: this is a front-end demo, so accounts live in localStorage.
// Passwords are never stored as plain text: we keep a SHA-256 hash.
// In a real product this logic belongs on a server (see README).
import { loadJSON, saveJSON } from './storage'

const USERS_KEY = 'todo-app:users'

export async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export async function registerUser({ username, email, password }) {
  const users = loadJSON(USERS_KEY, [])
  const cleanEmail = email.trim().toLowerCase()

  if (users.some((u) => u.email === cleanEmail)) {
    throw new Error('An account with this email already exists')
  }

  const user = { username: username.trim(), email: cleanEmail, passwordHash: await hashPassword(password) }
  saveJSON(USERS_KEY, [...users, user])
  return { username: user.username, email: user.email }
}

export async function loginUser({ email, password }) {
  const users = loadJSON(USERS_KEY, [])
  const cleanEmail = email.trim().toLowerCase()
  const user = users.find((u) => u.email === cleanEmail)

  // Same message for "no user" and "wrong password", so we do not
  // tell an attacker which emails have accounts
  if (!user || user.passwordHash !== (await hashPassword(password))) {
    throw new Error('Wrong email or password')
  }
  return { username: user.username, email: user.email }
}
