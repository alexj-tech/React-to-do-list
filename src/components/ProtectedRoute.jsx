import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Shows the page only when someone is logged in, otherwise goes to /login
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

export default ProtectedRoute
