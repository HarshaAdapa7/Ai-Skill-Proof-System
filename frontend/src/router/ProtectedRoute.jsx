import { Navigate } from "react-router-dom"

export default function ProtectedRoute({ children, allowedRoles }) {

  const token = localStorage.getItem("token")
  const role = localStorage.getItem("role")

  if (!token) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    // Redirect to their respective home if they try to access unauthorized pages
    if (role === "recruiter") return <Navigate to="/recruiter" replace />
    return <Navigate to="/" replace />
  }

  return children
}