import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProtectedRoute = ({ children, role }) => {
  // prefer context, but tolerate a brief race by falling back to localStorage
  let user = null
  let ctx = null
  try {
    ctx = useAuth()
    user = ctx.user || null
    // if context doesn't yet have user (race), try localStorage and hydrate context
    if (!user) {
      const auth = JSON.parse(localStorage.getItem('auth') || 'null')
      if (auth?.token && auth?.user) {
        user = auth.user
        // hydrate context so subsequent checks use provider state
        try {
          ctx.login?.(auth.user, auth.token, auth.expiresAt);
        } catch (err) {
          // ignore
        }
      }
    }
  } catch (e) {
    // useAuth throws when provider is missing; fall back to localStorage
    const auth = JSON.parse(localStorage.getItem('auth') || 'null')
    user = auth?.user || null
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (role && user.role !== role) {
    // redirect to role-based home or root
    return <Navigate to={`/${user.role || ''}`} replace />
  }

  // If children provided, render them, otherwise render nested route outlet
  return children || <Outlet />
}

export default ProtectedRoute