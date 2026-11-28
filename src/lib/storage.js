// Small helpers around localStorage.
// JSON.parse can fail if the stored value is broken, so we always
// fall back to a default value instead of crashing the app.

export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}
