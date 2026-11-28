import '@testing-library/jest-dom/vitest'

// Start every test with empty browser storage
beforeEach(() => {
  localStorage.clear()
})
