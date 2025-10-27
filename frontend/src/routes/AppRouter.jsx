import { createBrowserRouter } from "react-router-dom"
import HomePage from "../pages/home/HomePage"
import Login from "../components/auth/Login"
import ProtectedRoute from "../components/ProtectedRoute"
import Profile from "../pages/Profile"
import AllPosts from "../pages/admin/AllPosts/AllPosts"
import Layout from "../components/leyout/Layout"
// If you have a Dashboard component, import it here
// import Dashboard from "../pages/dashboard/Dashboard";



export const router = createBrowserRouter([
  // Public Routes
  {
    path: "/",
    element: <Layout />, // Use 'element' for JSX
    children: [
      { index: true, element: <HomePage /> },
      { path:"/home", element: <HomePage /> },
    ],
  },
  // Login Route
  {
    path: "/login",
    element: <Login registerAs="login" />,
  },
   {
    path: "/register",
    element: <Login registerAs="register" />,
  },
  // User Routes
  {
    path: "/user",
    element: (
      <ProtectedRoute role="user">
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      // { index: true, element: <HomePage /> },
      // { path: "dashboard", element: <Dashboard /> }, // Uncomment if Dashboard exists
      { path: "profile", element: <Profile /> },
    ],
  },
  // Admin Routes
  {
    path: "/admin",
    element: (
      <ProtectedRoute role="admin">
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <HomePage /> },
      // { path: "profile", element: <Profile /> },
      { path: "dashboard", element: <AllPosts /> },
      { path: "all-posts", element: <AllPosts /> },
    ],
  },
  {
    path: "*",
    element: (<div>Element didn't find</div>)
  }
]);