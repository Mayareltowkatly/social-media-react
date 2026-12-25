import { createBrowserRouter, Navigate, RouterProvider } from "react-router"
import Register from "./pages/Auth/Register"
import Feed from "./pages/Feed/Feed"
import Profile from "./pages/Profile/Profile"
import Notification from "./pages/Notification/Notification"
import Notfound from "./pages/Notfound/Notfound"
import Login from "./pages/Auth/Login"
import AuthLayout from "./Layout/AuthLayout"
import MainLayout from "./Layout/MainLayout"
import { Bounce, ToastContainer } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css'
import ProtectedAuth from "./protectedRoutes/ProtectedAuth"
import ProtectedApp from "./protectedRoutes/ProtectedApp"
import PostDetails from "./components/PostDetails"
import ChangePassword from "./components/ChangePassword"


const router = createBrowserRouter ([
    {path:"/auth", element:<ProtectedAuth><AuthLayout/></ProtectedAuth>, children:[
      {index:true , element:<Navigate to ="login" replace />},
      {path:"login", element:<Login/>},
      {path:"register", element:<Register/>}
    ]},

    {path:"", element:<ProtectedApp><MainLayout/></ProtectedApp>, children:[
      {index:true, element:<Navigate to="/home" replace />},
      {path:"/home", element:<Feed/>},
      {path:"/profile", element:<Profile />},
      {path:"/notification", element:<Notification />},
      {path:"/postDetails/:postId", element:<PostDetails />},
      {path:"*", element: <Notfound />},
      { path: "settings", element: <ChangePassword /> }
    ]}

    ])
    
function App() {
  
  return(
    <>
    <div className="font-main">
      <RouterProvider router={router} />
      
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover={false}
        theme="light"
        transition={Bounce}
      />
    </div>
    </>
  )
}

export default App
