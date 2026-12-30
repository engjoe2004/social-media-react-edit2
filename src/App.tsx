
// @ts-expect-error: package ships without types
import { Offline } from "react-detect-offline";
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import AuthLayout from './Layouts/AuthLayout'
import Login from './Pages/Login'
import Regiester from './Pages/Register'
import Feed from './Pages/Feed'
import Notifications from './Pages/Notifications'
import Notfound from './Pages/Notfound'
import MainLayout from './Layouts/MainLayout'

import GuestProtectedRoute from './Components/GuestProtectedRoute'
import AuthProtectedRoute from './Components/AuthProtectedRoute'
import PostDetails from './Components/Post/PostDatails'
import Profile from './Pages/Profile'

function App() {
let x = createBrowserRouter([
  {
    path :'', element :<AuthProtectedRoute><AuthLayout/></AuthProtectedRoute> ,children :[
      {path :'login',element : <Login/>},
      {path :'register',element : <Regiester/>},
      
      
    ]
  },
  {
    path :'',element:<GuestProtectedRoute><MainLayout/></GuestProtectedRoute>,children : [
            {index : true,element :<Feed/>},
      {path :'notifications',element :<Notifications/>},
      {path :'profile',element : <Profile/>},
      {path :'profile/:id',element : <Profile/>},
      {path : 'postDetails/:id',element : <PostDetails/>},
      {path :'*',element : <Notfound/>}
    ]
  }
])

  return (
    <>
    <Offline><p className="bg-amber-100 p-2 text-center">You’re offline. Check your connection.</p></Offline>
     <RouterProvider router={x}/>
    </>
  )
}

export default App
