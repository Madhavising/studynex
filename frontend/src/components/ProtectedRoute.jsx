// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// export default function ProtectedRoute({ children, role }) {
//   const { user } = useAuth();

//   // Not logged in
//   if (!user) return <Navigate to="/login" replace />;

//   // Logged in, but wrong role (e.g. a student opening an admin page)
//   if (role && user.role !== role) {
//     return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
//   }

//   return children;
// }

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ role, children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="text-center py-24 text-gray-400">Loading...</p>;
  }

  if (!user) return <Navigate to="/login" replace />;

  if (role && user.role !== role) {
    return <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />;
  }

  return children;
};

export default ProtectedRoute;