// src/components/auth/ProtectedRoute.jsx
import { Loader } from "lucide-react";
import { Navigate, Outlet } from "react-router-dom";
import { useUserContext } from "../../context/studentContextProv";
import {
  ADMIN_DASHBOARD_ROUTE,
  LOGIN_ROUTE,
  STUDENT_DASHBOARD_ROUTE,
  TEACHER_DASHBOARD_ROUTE
} from "../../router/RouteConstants";

// Defining role redirects here

const roleRedirects = {
  "admin": ADMIN_DASHBOARD_ROUTE,
  "student": STUDENT_DASHBOARD_ROUTE,
  "teacher": TEACHER_DASHBOARD_ROUTE
};

export default function ProtectedRoute({ allowedRoles }) {
  const { authenticated, user, loading } = useUserContext();

  if (loading) {
    return ( <div className="flex items-center justify-center  h-screen"> 
    
    Loading...  <Loader className="animate-spin p-0.5" />
    </div>
    )
  }

  if (!authenticated) {
    return <Navigate to={LOGIN_ROUTE} replace />;
  }
  

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={roleRedirects[user.role] || LOGIN_ROUTE} replace />;
  }

  return <Outlet />;
}
