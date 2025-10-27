// context/AuthContext.jsx
import { createContext, useContext, useState } from 'react'

// create context with explicit null default
const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  // Initialize from localStorage so authentication persists across reloads
  const initialAuth = (() => {
    try {
      const raw = localStorage.getItem('auth')
      if (!raw) return { user: null, token: null }
      const parsed = JSON.parse(raw)
      return { user: parsed.user || null, token: parsed.token || null }
    } catch (e) {
      return { user: null, token: null }
    }
  })()

  const [user, setUser] = useState(initialAuth.user)
  const [token, setToken] = useState(initialAuth.token)

const login = (userData, jwt, expiresAt) => {
  setUser(userData)
  setToken(jwt)
  try {
    const expiry = expiresAt || (Date.now() + 1000 * 60 * 60 * 24) // default 24h
    localStorage.setItem('auth', JSON.stringify({ user: userData, token: jwt, expiresAt: expiry }))
  } catch (e) {
    // ignore
  }
}

  const logout = () => {
    setUser(null)
    setToken(null)
    try {
      localStorage.removeItem('auth')
    } catch (e) {}
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (ctx === null) {
    // helpful error when hook used outside provider
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}
