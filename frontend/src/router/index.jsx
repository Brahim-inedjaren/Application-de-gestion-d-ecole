import { createBrowserRouter } from "react-router-dom";
import AdminDashboard from "../components/Admin/AdminDashboard";
import StudentDashboard from "../components/Student/StudentDashboard";
import TeacherDashboard from "../components/Teacher/TeacherDashboard";
import AdminDashboardLayout from "../Layout/AdminDashboardLayout";
import StudentDashboardLayout from "../Layout/StudentDashboardLayout";
import TeacherDashboardLayout from "../Layout/TeacherDashboardLayout";

import ManageParents from "../components/Admin/ManageParents";
import ProtectedRoute from "../components/ProtectedRoutes/ProtectedRoute";
import GuestLayout from "../Layout/GuestLayout";
import Layout from "../Layout/Layout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import Register from "../pages/Register";
import Users from "../pages/Users";
import { ADMIN_DASHBOARD_ROUTE, ADMIN_MANAGE_PARENTS_ROUTE, LOGIN_ROUTE, STUDENT_DASHBOARD_ROUTE, TEACHER_DASHBOARD_ROUTE } from "./RouteConstants";


export const router = createBrowserRouter([
    
    //first layout
    {

        element: <Layout/>,
        children: [
    {
        path : '/',
        element: <Home/>
    },
    
   
    {
        path : '/register',
        element : <Register />
    },
    {
        path : '/users',
        element : <Users />
    },

    {
        path: '*',
        element: <NotFound/>
   }
        ]
    
    }
    ,
    //2nd layout
    {
        element: <GuestLayout/>,
        children: [

    {
        path : LOGIN_ROUTE,
        element : <Login/>
    },
        ]
    
    }
    ,
    //3rd layout
    {element:  <ProtectedRoute allowedRoles={["student"]} />,
    children:[
        {
         element: <StudentDashboardLayout />,
         children: [
             {
               path : STUDENT_DASHBOARD_ROUTE,
               element : <StudentDashboard />
    }
        ]
    }]

       
    
    },
    //4th layout
   {
    element: <ProtectedRoute allowedRoles={["admin"]} />,
    children: [
      {
        element: <AdminDashboardLayout />,
        children: [
          { path: ADMIN_DASHBOARD_ROUTE, element: <AdminDashboard /> },
          { path: ADMIN_MANAGE_PARENTS_ROUTE, element: <ManageParents /> }
        ]
      }
    ]
  },
    
    //5th layout
   {
    element: <ProtectedRoute allowedRoles={["teacher"]} />,
    children: [
      {
        element: <TeacherDashboardLayout />,
        children: [{ path: TEACHER_DASHBOARD_ROUTE, element: <TeacherDashboard /> }]
      }
    ]
  }
]);